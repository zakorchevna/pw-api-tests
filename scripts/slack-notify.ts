import fs from 'fs';
import path from 'path';

interface PlaywrightTestResult {
  status: string;
}

interface PlaywrightTest {
  results: PlaywrightTestResult[];
}

interface PlaywrightSpec {
  title: string;
  file?: string;
  tests: PlaywrightTest[];
}

interface PlaywrightSuite {
  title: string;
  file?: string;
  specs?: PlaywrightSpec[];
  suites?: PlaywrightSuite[];
}

interface PlaywrightReport {
  suites: PlaywrightSuite[];
  stats: {
    expected: number;
    unexpected: number;
    skipped: number;
    duration: number;
  };
}

function collectFailedTests(suites: PlaywrightSuite[]): string[] {
  const failed: string[] = [];

  for (const suite of suites) {
    for (const spec of suite.specs || []) {
      const isFailed = spec.tests.some((test) =>
        test.results.some((result) =>
          ['failed', 'timedOut', 'interrupted'].includes(result.status),
        ),
      );

      if (isFailed) {
        const label = spec.file
          ? spec.file.replace(/^.*tests\/api\//, '').replace(/\.spec\.ts$/, '')
          : spec.title;
        failed.push(label);
      }
    }

    if (suite.suites?.length) {
      failed.push(...collectFailedTests(suite.suites));
    }
  }

  return failed;
}

function parseReport(reportPath: string) {
  const raw = fs.readFileSync(reportPath, 'utf8');
  const report: PlaywrightReport = JSON.parse(raw);

  const passed = report.stats.expected;
  const failed = report.stats.unexpected;
  const skipped = report.stats.skipped;
  const total = passed + failed + skipped;
  const duration = (report.stats.duration / 1000).toFixed(1);
  const passRate = total > 0 ? Math.round((passed / total) * 100) : 0;
  const failedTests = collectFailedTests(report.suites);

  return { passed, failed, skipped, total, duration, passRate, failedTests };
}

function buildProgressBar(passRate: number): string {
  const filled = Math.round(passRate / 10);
  return `${'▓'.repeat(filled)}${'░'.repeat(10 - filled)} ${passRate}%`;
}

async function sendSlackNotification() {
  const webhookUrl = process.env.SLACK_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error('SLACK_WEBHOOK_URL is not set');
    process.exit(1);
  }

  const reportPath = process.env.PLAYWRIGHT_JSON_REPORT
    || path.resolve(__dirname, '../test-results/report.json');

  if (!fs.existsSync(reportPath)) {
    console.error(`Report not found: ${reportPath}`);
    process.exit(1);
  }

  const { passed, failed, skipped, total, duration, passRate, failedTests } = parseReport(reportPath);

  const isSuccess = failed === 0;
  const statusLabel = isSuccess ? 'Passed' : 'Failed';
  const reportLink = process.env.REPORT_LINK || '';
  const repo = process.env.GITHUB_REPOSITORY || 'pw-api-tests';
  const branch = process.env.GITHUB_REF_NAME || 'create-api-test';

  const blocks: Record<string, unknown>[] = [
    {
      type: 'header',
      text: { type: 'plain_text', text: `Petstore API Tests — ${statusLabel}`, emoji: true },
    },
    {
      type: 'context',
      elements: [
        { type: 'mrkdwn', text: `*${repo}*  ·  branch: \`${branch}\`  ·  ${duration}s` },
      ],
    },
    { type: 'divider' },
    {
      type: 'section',
      fields: [
        { type: 'mrkdwn', text: `*Total*\n${total}` },
        { type: 'mrkdwn', text: `*Passed*\n${passed}` },
        { type: 'mrkdwn', text: `*Failed*\n${failed}` },
        { type: 'mrkdwn', text: `*Skipped*\n${skipped}` },
      ],
    },
    {
      type: 'section',
      text: { type: 'mrkdwn', text: `*Pass rate*\n\`${buildProgressBar(passRate)}\`` },
    },
  ];

  if (failedTests.length > 0) {
    blocks.push(
      { type: 'divider' },
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `*Failed tests (${failedTests.length})*\n${failedTests.map((t) => `• \`${t}\``).join('\n')}`,
        },
      },
    );
  }

  if (reportLink) {
    blocks.push(
      { type: 'divider' },
      {
        type: 'actions',
        elements: [
          {
            type: 'button',
            text: { type: 'plain_text', text: 'View HTML Report', emoji: true },
            url: reportLink,
            style: isSuccess ? 'primary' : 'danger',
          },
        ],
      },
    );
  }

  const payload = {
    text: `Petstore API Tests — ${statusLabel} (${passed}/${total} passed)`,
    attachments: [
      {
        color: isSuccess ? '#2eb886' : '#e01e5a',
        blocks,
      },
    ],
  };

  const res = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (res.ok) {
    console.log('Slack notification sent successfully');
  } else {
    console.error(`Slack notification failed: ${res.status} ${res.statusText}`);
    process.exit(1);
  }
}

sendSlackNotification();
