// Data files are imported through tools/yaml-loader.cjs and validated in src/content/.
declare module "*.yml" {
  const data: unknown;
  export default data;
}
