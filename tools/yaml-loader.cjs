// Turbopack loader: turns a YAML data file (content/*.yml) into a JS module
// exporting the parsed data. Syntax errors fail the build with the line number.
// eslint-disable-next-line @typescript-eslint/no-require-imports -- Turbopack loaders are CommonJS modules.
const { parse } = require("yaml");

module.exports = function yamlLoader(source) {
  return `export default ${JSON.stringify(parse(source))};`;
};
