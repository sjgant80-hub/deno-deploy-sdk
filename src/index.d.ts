/**
 * deno-deploy-sdk TypeScript declarations
 */
export interface DenoDeployOptions {
  apiKey?: string;
  baseURL?: string;
  headers?: Record<string, string>;
}

export class DenoDeploy {
  constructor(options?: DenoDeployOptions);
  request(path: string, opts?: RequestInit): Promise<any>;
}

export default DenoDeploy;

export const meta: {
  name: string;
  category: string;
  homepage: string;
  docs_url: string;
  endpoints_count: number;
};
