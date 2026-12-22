const { existsSync } = require('fs');
const { NODE_ENV, npm_command } = process.env;

// A production-only source install has no compiler. Packing still requires one.
const productionInstall =
  NODE_ENV === 'production' && ['ci', 'install'].includes(npm_command);

if (!productionInstall || existsSync('node_modules/typescript')) {
  require('typescript/bin/tsc');
}
