const fs = require('node:fs');
const path = require('node:path');
class BrowserWorker {
  async open() {
    let playwright;
    try { playwright = require('playwright'); }
    catch {
      const root = process.env.RUNTIME_NODE_MODULES;
      if (!root) throw Error('Playwright is missing. Run npm ci, or set RUNTIME_NODE_MODULES to an existing runtime.');
      playwright = require(path.join(root, 'playwright'));
    }
    const macChrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
    const executablePath = process.env.BROWSER_EXECUTABLE || (fs.existsSync(macChrome) ? macChrome : undefined);
    this.browser = await playwright.chromium.launch({ ...(executablePath ? { executablePath } : {}), headless: true });
    this.context = await this.browser.newContext({ viewport: { width: 1280, height: 720 } });
    await this.context.route('**/*', request => request.abort());
    this.page = await this.context.newPage();
    return this;
  }
  async close() { if (this.browser) await this.browser.close(); }
}
module.exports = { BrowserWorker };
