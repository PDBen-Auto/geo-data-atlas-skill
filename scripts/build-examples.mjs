import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
const root=fileURLToPath(new URL('../',import.meta.url));
for(const language of ['en','zh-CN'])for(const sample of ['service-equipment','charging-network','customer-deployments','annual-shipments']){
 execFileSync(process.execPath,[resolve(root,'scripts/build.mjs'),'--sample',sample,'--lang',language,'--out',resolve(root,'docs',language,sample+'.html'),'--force'],{stdio:'inherit'});
}
