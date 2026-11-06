import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
export const runtime="nodejs";
export async function GET(){
const logo=await readFile(join(process.cwd(),"public/images/logo-blue.png"));
return new ImageResponse(<div style={{width:"100%",height:"100%",background:"#ffffff",color:"#092650",display:"flex",flexDirection:"column",padding:"65px 80px",justifyContent:"space-between",fontFamily:"sans-serif"}}><img src={"data:image/png;base64,"+logo.toString("base64")} alt="Zain Auto Service" width={1040} height={300}/><div style={{display:"flex",flexDirection:"column",borderTop:"1px solid #dce5f0",paddingTop:20}}><div style={{display:"flex",fontSize:30,fontWeight:700,color:"#0968d4"}}>Quality Service. Smooth Drive. Fair Price.</div><div style={{display:"flex",fontSize:23,marginTop:10}}>As Saadah, Riyadh · Saudi Arabia</div></div></div>,{width:1200,height:630});
}
