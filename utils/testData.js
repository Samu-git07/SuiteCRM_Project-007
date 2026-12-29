const fs = require('fs');
const path = require('path');

function loadJson(fileName) {
  const fullPath = path.isAbsolute(fileName)
    ? fileName
    : path.join(process.cwd(), 'test-data', fileName);
  return JSON.parse(fs.readFileSync(fullPath, 'utf8'));
}

function uniqueName(prefix = 'item') {
  const stamp = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  return `${prefix}_${stamp}`;
}

module.exports = {
  loadJson,
  uniqueName,
};