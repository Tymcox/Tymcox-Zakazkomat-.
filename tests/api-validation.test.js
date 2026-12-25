import test from "node:test";
import assert from "node:assert/strict";
import { onRequestPost as leadPost } from "../functions/api/lead.js";
import { onRequestPost as partnerPost } from "../functions/api/partner.js";
import { onRequest as adminRequest } from "../functions/api/admin/leads.js";

function fakeDb({recent=0}={}) {
  const calls=[];
  const db={
    calls,
    async batch(statements){calls.push({kind:"batch",count:statements.length});return {success:true};},
    prepare(sql){const q={sql,params:[],bind(...params){this.params=params;return this;},async first(){calls.push({kind:"first",sql:this.sql,params:this.params});return {n:recent};},async run(){calls.push({kind:"run",sql:this.sql,params:this.params});return {meta:{last_row_id:42}};}};return q;}
  };
  return db;
}
function req(path,data){return new Request("https://test.local"+path,{method:"POST",headers:{"content-type":"application/json","CF-Connecting-IP":"192.0.2.10"},body:JSON.stringify(data)});}
const lead={name:"Testovací zákazník",phone:"+420 777 000 111",email:"test@example.invalid",place:"České Budějovice",category:"Ocelové konstrukce a montáže",description:"Syntetická testovací poptávka",consent:"yes"};
const partner={company:"Testovací firma",contact:"Testovací kontakt",email:"firma@example.invalid",phone:"+420 777 000 222",trade:"Montáže ocelových konstrukcí",regions:"Jihočeský kraj",note:"Test",privacy_ack:"yes"};

test("lead: valid request is stored and returns 201",async()=>{const DB=fakeDb();const res=await leadPost({request:req("/api/lead",lead),env:{DB,INTAKE_ENABLED:"true"}});assert.equal(res.status,201);assert.equal((await res.json()).ok,true);assert.equal(DB.calls.filter(x=>x.kind==="run").length,1);});
test("lead: missing consent is rejected",async()=>{const DB=fakeDb();const res=await leadPost({request:req("/api/lead",{...lead,consent:""}),env:{DB,INTAKE_ENABLED:"true"}});assert.equal(res.status,400);assert.equal(DB.calls.filter(x=>x.kind==="run").length,0);});
test("lead: invalid email is rejected",async()=>{const DB=fakeDb();const res=await leadPost({request:req("/api/lead",{...lead,email:"not-an-email"}),env:{DB,INTAKE_ENABLED:"true"}});assert.equal(res.status,400);assert.equal(DB.calls.filter(x=>x.kind==="run").length,0);});
test("lead: honeypot is accepted silently without database write",async()=>{const DB=fakeDb();const res=await leadPost({request:req("/api/lead",{...lead,website:"bot"}),env:{DB,INTAKE_ENABLED:"true"}});assert.equal(res.status,200);assert.equal(DB.calls.length,0);});
test("lead: rate limit blocks sixth recent request",async()=>{const DB=fakeDb({recent:5});const res=await leadPost({request:req("/api/lead",lead),env:{DB,INTAKE_ENABLED:"true"}});assert.equal(res.status,429);assert.equal(DB.calls.filter(x=>x.kind==="run").length,0);});
test("partner: valid application is stored",async()=>{const DB=fakeDb();const res=await partnerPost({request:req("/api/partner",partner),env:{DB,INTAKE_ENABLED:"true"}});assert.equal(res.status,201);assert.equal((await res.json()).ok,true);assert.equal(DB.calls.filter(x=>x.kind==="run").length,1);});
test("partner: privacy acknowledgement is required",async()=>{const DB=fakeDb();const res=await partnerPost({request:req("/api/partner",{...partner,privacy_ack:""}),env:{DB,INTAKE_ENABLED:"true"}});assert.equal(res.status,400);assert.equal(DB.calls.filter(x=>x.kind==="run").length,0);});
test("partner: honeypot is accepted silently without database write",async()=>{const DB=fakeDb();const res=await partnerPost({request:req("/api/partner",{...partner,website:"bot"}),env:{DB,INTAKE_ENABLED:"true"}});assert.equal(res.status,200);assert.equal(DB.calls.length,0);});
test("both endpoints: unavailable database returns 503",async()=>{const a=await leadPost({request:req("/api/lead",lead),env:{}});const b=await partnerPost({request:req("/api/partner",partner),env:{}});assert.equal(a.status,503);assert.equal(b.status,503);});

test("lead: intake is disabled by default before legal launch",async()=>{const DB=fakeDb();const res=await leadPost({request:req("/api/lead",lead),env:{DB}});assert.equal(res.status,503);assert.equal(DB.calls.length,0);});
test("partner: intake is disabled by default before legal launch",async()=>{const DB=fakeDb();const res=await partnerPost({request:req("/api/partner",partner),env:{DB}});assert.equal(res.status,503);assert.equal(DB.calls.length,0);});

test("lead: malformed JSON is rejected with 400 when intake is enabled",async()=>{
  const request=new Request("https://test.local/api/lead",{method:"POST",headers:{"content-type":"application/json"},body:"{"});
  const res=await leadPost({request,env:{DB:fakeDb(),INTAKE_ENABLED:"true"}});
  assert.equal(res.status,400);
});

test("partner: malformed JSON is rejected with 400 when intake is enabled",async()=>{
  const request=new Request("https://test.local/api/partner",{method:"POST",headers:{"content-type":"application/json"},body:"{"});
  const res=await partnerPost({request,env:{DB:fakeDb(),INTAKE_ENABLED:"true"}});
  assert.equal(res.status,400);
});

test("admin: missing token is rejected before database access",async()=>{
  const request=new Request("https://test.local/api/admin/leads");
  const res=await adminRequest({request,env:{DB:fakeDb()}});
  assert.equal(res.status,401);
});

test("admin: incorrect token is rejected before database access",async()=>{
  const request=new Request("https://test.local/api/admin/leads",{headers:{Authorization:"Bearer wrong-token"}});
  const res=await adminRequest({request,env:{DB:fakeDb(),ADMIN_TOKEN:"correct-token"}});
  assert.equal(res.status,401);
});

test("admin: invalid status update is rejected",async()=>{
  const request=new Request("https://test.local/api/admin/leads",{method:"PATCH",headers:{Authorization:"Bearer test-token","content-type":"application/json"},body:JSON.stringify({id:1,status:"delete-all",type:"lead"})});
  const res=await adminRequest({request,env:{DB:fakeDb(),ADMIN_TOKEN:"test-token"}});
  assert.equal(res.status,400);
});

test("lead: non-JSON content type is rejected",async()=>{
  const request=new Request("https://test.local/api/lead",{method:"POST",headers:{"content-type":"text/plain"},body:"{}"});
  const res=await leadPost({request,env:{DB:fakeDb(),INTAKE_ENABLED:"true"}});
  assert.equal(res.status,415);
});

test("partner: oversized request is rejected",async()=>{
  const request=new Request("https://test.local/api/partner",{method:"POST",headers:{"content-type":"application/json","content-length":"20000"},body:"{}"});
  const res=await partnerPost({request,env:{DB:fakeDb(),INTAKE_ENABLED:"true"}});
  assert.equal(res.status,413);
});

test("admin: PATCH requires JSON content type",async()=>{
  const request=new Request("https://test.local/api/admin/leads",{method:"PATCH",headers:{"Authorization":"Bearer test-token","content-type":"text/plain"},body:"{}"});
  const res=await adminRequest({request,env:{DB:fakeDb(),ADMIN_TOKEN:"test-token"}});
  assert.equal(res.status,415);
});

test("admin: database failures return controlled 500",async()=>{
  const DB={prepare(){return {all:async()=>{throw new Error("private database detail")}}}};
  const request=new Request("https://test.local/api/admin/leads",{headers:{"Authorization":"Bearer test-token"}});
  const res=await adminRequest({request,env:{DB,ADMIN_TOKEN:"test-token"}});
  assert.equal(res.status,500);
  assert.doesNotMatch(await res.text(),/private database detail/);
});
