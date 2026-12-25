const fs = require('node:fs');
const path = require('node:path');
class AuditStore {
  constructor(directory) { this.directory = path.resolve(directory); }
  save(result, filename = 'demo-result.json') {
    if (!/^[\w.-]+\.json$/.test(filename)) throw Error('Invalid report filename');
    fs.mkdirSync(this.directory, { recursive: true });
    const target = path.join(this.directory, filename);
    fs.writeFileSync(target, JSON.stringify(result, null, 2));
    return target;
  }
}
module.exports = { AuditStore };
