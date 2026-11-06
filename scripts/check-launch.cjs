const {loadEnvConfig}=require('@next/env');
loadEnvConfig(process.cwd());
const errors=[];
try{
  const url=new URL(process.env.SITE_URL||'');
  if(url.protocol!=='https:'||url.username||url.password||url.pathname!=='/'||url.search||url.hash||!url.hostname.includes('.')||/localhost|example\.(com|org|net)|127\.0\.0\.1/.test(url.hostname))errors.push('SITE_URL must be the final HTTPS origin, without a path, query, or placeholder domain.');
}catch{errors.push('Set SITE_URL to the final HTTPS domain.');}
if(process.env.SITE_INDEXABLE!=='true')errors.push('Set SITE_INDEXABLE=true only for the final public deployment.');
if(process.env.VERCEL_ENV==='preview')errors.push('Preview deployments intentionally remain non-indexable.');
if(errors.length){for(const error of errors)console.error(error);process.exitCode=1;}else console.log('Launch configuration is ready. Rebuild/redeploy with these environment values.');
