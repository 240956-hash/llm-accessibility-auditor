const fs = require('node:fs');
const path = require('node:path');
class RuleScanner {
  async scan(page) {
    await page.evaluate(source => window.eval(source), fs.readFileSync(path.join(__dirname, '../vendor/axe.min.js'), 'utf8'));
    return page.evaluate(async () => {
      const result = await axe.run(document, { runOnly: { type: 'rule', values: ['button-name', 'image-alt', 'label', 'link-name'] } });
      return result.violations.flatMap(violation => violation.nodes.map(node => ({
        rule: violation.id, impact: violation.impact, target: node.target.join(' '), html: node.html
      })));
    });
  }
}
module.exports = { RuleScanner };
