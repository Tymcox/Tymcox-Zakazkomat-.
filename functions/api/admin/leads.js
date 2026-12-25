const json=(body,status=200)=>new Response(JSON.stringify(body),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff"}});
function authorized(request,env){const expected=env.ADMIN_TOKEN;if(!expected)return false;const got=(request.headers.get("Authorization")||"").replace(/^Bearer\s+/i,"");if(got.length!==expected.length)return false;let diff=0;for(let i=0;i<got.length;i++)diff|=got.charCodeAt(i)^expected.charCodeAt(i);return diff===0}
async function readJson(request,maxBytes=8192){
 const type=(request.headers.get("content-type")||"").split(";")[0].trim().toLowerCase();if(type!=="application/json")return {error:"Očekáván je požadavek ve formátu JSON.",status:415};
 if(Number(request.headers.get("content-length")||0)>maxBytes)return {error:"Požadavek je příliš velký.",status:413};
 let raw;try{raw=await request.text()}catch{return {error:"Požadavek se nepodařilo přečíst.",status:400}}
 if(new TextEncoder().encode(raw).byteLength>maxBytes)return {error:"Požadavek je příliš velký.",status:413};
 try{return {data:JSON.parse(raw)}}catch{return {error:"Neplatný JSON.",status:400}}
}
export async function onRequest({request,env}){
 if(!authorized(request,env))return json({error:"Neautorizovaný přístup."},401);
 if(!env.DB)return json({error:"Databáze není připojena."},503);
 try{
  if(request.method==="GET"){
   await env.DB.batch([env.DB.prepare("DELETE FROM leads WHERE updated_at <= datetime('now','-365 days')"),env.DB.prepare("DELETE FROM partner_applications WHERE updated_at <= datetime('now','-365 days')")]);
   const [leads,partners]=await Promise.all([env.DB.prepare("SELECT id,name,phone,email,place,category,description,status,created_at FROM leads ORDER BY id DESC LIMIT 100").all(),env.DB.prepare("SELECT id,company_name,contact_name,email,phone,trade,regions,note,status,created_at,updated_at FROM partner_applications ORDER BY id DESC LIMIT 100").all()]);
   return json({leads:leads.results||[],partners:partners.results||[]});
  }
  if(request.method==="PATCH"){
   const parsed=await readJson(request);if(parsed.error)return json({error:parsed.error},parsed.status);const d=parsed.data;
   if(!d||typeof d!=="object"||Array.isArray(d))return json({error:"Neplatný požadavek."},400);
   const id=Number(d.id),status=String(d.status||""),type=d.type==="partner"?"partner":"lead";
   if(!Number.isSafeInteger(id)||id<1)return json({error:"Neplatné ID."},400);
   if(type==="partner"){if(!["pending","approved","rejected"].includes(status))return json({error:"Neplatný stav registrace firmy."},400);const result=await env.DB.prepare("UPDATE partner_applications SET status=?,updated_at=datetime('now') WHERE id=?").bind(status,id).run();if(!result.meta?.changes)return json({error:"Registrace firmy nebyla nalezena."},404)}
   else{if(!["new","contacted","assigned","closed","rejected"].includes(status))return json({error:"Neplatný stav poptávky."},400);const result=await env.DB.prepare("UPDATE leads SET status=?,updated_at=datetime('now') WHERE id=?").bind(status,id).run();if(!result.meta?.changes)return json({error:"Poptávka nebyla nalezena."},404)}
   return json({ok:true});
  }
  return json({error:"Metoda není povolena."},405);
 }catch{return json({error:"Operaci se nepodařilo dokončit. Zkuste to prosím později."},500)}
}
