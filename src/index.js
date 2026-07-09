/**
 * deno-deploy-sdk · sovereign wrapper for Deno Deploy
 * Serverless
 *
 * Auto-generated from target docs · 2026-07-09
 * generic HTTP client
 *
 * Docs (upstream): https://docs.deno.com/deploy/api/rest/
 * Homepage: https://deno.com/deploy
 */

export class DenoDeploy {
  constructor({ apiKey, baseURL = 'https://deno.com/deploy', headers = {} } = {}) {
    this.apiKey = apiKey;
    this.baseURL = baseURL;
    this.headers = {
      
      
      ...headers
    };
  }

  /** Not yet implemented — this API's OpenAPI spec was not machine-parseable. Use fetch() directly against https://docs.deno.com/deploy/api/rest/. */
  async request(path, opts = {}) {
    const res = await fetch(this.baseURL + path, { ...opts, headers: { ...this.headers, ...opts.headers } });
    if (!res.ok) throw new Error('deno-deploy ' + res.status);
    return res.json();
  }
}

export default DenoDeploy;

// Metadata
export const meta = {
  "name": "Deno Deploy",
  "category": "Serverless",
  "homepage": "https://deno.com/deploy",
  "docs_url": "https://docs.deno.com/deploy/api/rest/",
  "endpoints_count": 0
};
