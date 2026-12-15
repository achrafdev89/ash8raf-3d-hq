import { fileURLToPath } from 'node:url';
// GitHub Pages serves this directory at /<repository-name>/.
const basePath=process.env.HQ_DEMO_BASE_PATH??'/ash8raf-3d-hq';
export default {
  output:'export',
  trailingSlash:true,
  basePath,
  env:{NEXT_PUBLIC_DEMO_BASE_PATH:basePath},
  turbopack:{root:fileURLToPath(new URL('..',import.meta.url))},
  images:{unoptimized:true},
};
