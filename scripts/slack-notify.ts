import fs from 'fs';
import path from 'path';

interface TestResult {
  status: string;
  duration: number;
}

interface Suite {
  title: string;
  specs: { title: string; tests: TestResult[] }[];
  suites: Suite[];
}

interface PlaywrightReport {
  suites: Suite[];
  stats: {
    expected: number;
    unexpected: number;
    skipped: number;
    duration: number;
  };
}

function parseReport(reportPath: string) {
  const raw = fs.readFileSync(reportPath, 'utf8');
  const report: PlaywrightReport = JSON.parse(raw);

  const passed = report.stats.expected;
  const failed = report.stats.unexpected;
  const skipped = report.stats.skipped;
  const total = passed + failed + skipped;
  const duration = (report.stats.duration / 1000).toFixed(1);

  return { passed, failed, skipped, total, duration };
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

  const { passed, failed, skipped, total, duration } = parseReport(reportPath);

  const status = failed > 0 ? 'FAILED' : 'PASSED';
  const emoji = failed > 0 ? ':x:' : ':white_check_mark:';
  const color = failed > 0 ? '#e74c3c' : '#2ecc71';

  const reportLink = process.env.REPORT_LINK || '';
  const testType = process.env.TEST_TYPE ? ` (${process.env.TEST_TYPE})` : '';

  const payload = {
    attachments: [
      {
        color,
        blocks: [
          {
            type: 'header',
            text: { type: 'plain_text', text: `${emoji} API Tests${testType} — ${status}` },
          },
          {
            type: 'section',
            fields: [
              { type: 'mrkdwn', text: `*Total:* ${total}` },
              { type: 'mrkdwn', text: `*Duration:* ${duration}s` },
              { type: 'mrkdwn', text: `*Passed:* ${passed}` },
              { type: 'mrkdwn', text: `*Failed:* ${failed}` },
              { type: 'mrkdwn', text: `*Skipped:* ${skipped}` },
            ],
          },
          ...(reportLink
            ? [{ type: 'actions', elements: [{ type: 'button', text: { type: 'plain_text', text: 'View Full Report' }, url: reportLink }] }]
            : []),
        ],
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
