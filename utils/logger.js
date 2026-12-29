const fs = require('fs');
const path = require('path');

const logsDir = path.join(process.cwd(), 'logs');
const logFile = path.join(logsDir, 'test-run.log');

function ensureLogsDir() {
  if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir, { recursive: true });
  }
}

function write(level, message) {
  ensureLogsDir();
  const timestamp = new Date().toISOString();
  const line = `[${timestamp}] [${level}] ${message}`;
  console.log(line);
  fs.appendFileSync(logFile, line + '\n', 'utf8');
}

const logger = {
  info: (msg) => write('INFO', msg),
  warn: (msg) => write('WARN', msg),
  error: (msg) => write('ERROR', msg),
  clear: () => {
    ensureLogsDir();
    fs.writeFileSync(logFile, '', 'utf8');
  },
};

module.exports = { logger };