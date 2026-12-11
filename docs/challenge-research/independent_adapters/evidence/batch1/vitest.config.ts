import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';
const here=(file:string)=>fileURLToPath(new URL(file,import.meta.url));
export default defineConfig({
 resolve:{alias:[
  {find:'crypto-lab-hidden-bit/experiments/style.css',replacement:here('./empty-style.ts')},
  {find:'crypto-lab-hidden-bit/experiments',replacement:here('./shared-workspace-stub.ts')},
 ]},
 test:{include:[here('./actual-adapters.test.ts')],environment:'node',fileParallelism:false,testTimeout:10000},
});
