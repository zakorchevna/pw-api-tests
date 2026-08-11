//for using methods(post,get,put,delete) in tests, but the setup of usage of this methods can be in one place
//you've set it up once and then use it in every tests
import { APIRequestContext, APIResponse } from '@playwright/test';

type RequestOptions = Parameters<APIRequestContext['get']>[1];

export class HttpClient {
  constructor(private request: APIRequestContext) {}

  async get(url: string, options?: RequestOptions): Promise<APIResponse> {
    console.log(`=> GET ${url}`);
    const res = await this.request.get(url, options);
    console.log(`<= ${res.status()} ${res.statusText()}`);
    return res;
  }

  async post(url: string, options?: RequestOptions): Promise<APIResponse> {
    console.log(`=> POST ${url}`);
    const res = await this.request.post(url, options);
    console.log(`<= ${res.status()} ${res.statusText()}`);
    return res;
  }

  async put(url: string, options?: RequestOptions): Promise<APIResponse> {
    console.log(`=> PUT ${url}`);
    const res = await this.request.put(url, options);
    console.log(`<= ${res.status()} ${res.statusText()}`);
    return res;
  }

  async delete(url: string, options?: RequestOptions): Promise<APIResponse> {
    console.log(`=> DELETE ${url}`);
    const res = await this.request.delete(url, options);
    console.log(`<= ${res.status()} ${res.statusText()}`);
    return res;
  }
}
