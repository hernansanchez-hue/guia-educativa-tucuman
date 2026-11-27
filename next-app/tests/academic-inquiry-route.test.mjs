import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {transformSync} from 'esbuild';
import {editorialCatalog} from '../lib/admin/editorial-model.mjs';
import {getVersionedPublicCatalogEntries} from '../lib/catalog/versioned-public-catalog.mjs';
import {INQUIRY_PRIVACY_VERSION} from '../lib/privacy/inquiry-consent.mjs';

// Exercise the same POST handler, catalog, eligibility and UUID mapping used by Next.
// Inject only the published revision, process environment and the outbound transport.
test('recepción académica: autorización territorial, consentimiento y acuse real del receptor',async()=>{
 const source=new URL('../app/api/public-inquiries/route.js',import.meta.url);
 const code=transformSync(await readFile(source,'utf8'),{format:'cjs'}).code;
 const catalog=editorialCatalog(getVersionedPublicCatalogEntries(),{includeLegacy:false});
 const modules={};
 for(const spec of [...code.matchAll(/require\("([^"]+)"\)/g)].map(m=>m[1])){
   modules[spec]=spec.endsWith('/published-editorial')?{getPublishedCatalog:async()=>catalog}:
     await import(spec.startsWith('node:')?spec:new URL(spec,source).href);
 }
 const mod={exports:{}},sent=[];
 const key='00000000-0000-4000-8000-000000000001';
 let accepted=true;
 const env={GET_CRM_MAPPING_PATH:new URL('../lib/integration/crm-mapping.json',import.meta.url),GET_CRM_INGEST_URL:'https://fixture.invalid/ingest',GET_CRM_INGEST_SECRET:'test-fixture'};
 new Function('require','exports','module','process','fetch',code)(
   spec=>modules[spec],mod.exports,mod,{env},async(_url,init)=>{
     sent.push(JSON.parse(init.body));return Response.json(accepted?{accepted:true,receiptId:'fixture-receipt'}:{accepted:false});
   });
 const venue='universidad-siglo-21-concepcion',offer=venue+'-abogacia';
 const post=(fields={})=>mod.exports.POST(new Request('http://localhost/api/public-inquiries',{
   method:'POST',headers:{origin:'http://localhost','content-type':'application/json','idempotency-key':key},
   body:JSON.stringify({institutionId:venue,privacyConsent:true,privacyVersion:INQUIRY_PRIVACY_VERSION,name:'Prueba local',phone:'3810000000',email:'qa@example.invalid',...fields})
 }));
 assert.equal((await post({privacyConsent:false})).status,400);
 const santa='instituto-santa-barbara-concepcion';
 for(const campus of catalog.institutions.filter(i=>i.id!==venue && i.id!==santa)){
   assert.equal((await post({institutionId:campus.id})).status,403,campus.id);
 }
 for(const fields of [{institutionId:'instituto-del-sur-monteros'},{institutionId:'inexistente'},{offeringId:'otra-sede'},{offeringId:venue+'-contador-publico'},{offeringId:''},{offeringId:false}])
   assert.equal((await post(fields)).status,403);
 assert.equal(sent.length,0);
 assert.equal((await post()).status,201);
 assert.equal(sent[0].programId,null);assert.equal(sent[0].publicOfferingId,null);
 assert.equal(sent[0].publicInstitutionId,venue);assert.equal(sent[0].idempotencyKey,key);
 assert.equal((await post({offeringId:offer})).status,201);
 assert.ok(sent[1].programId);assert.equal(sent[1].publicOfferingId,offer);
 assert.equal((await post({institutionId:santa})).status,201);
 assert.equal(sent[2].publicInstitutionId,santa);assert.equal(sent[2].programId,null);
 accepted=false;assert.equal((await post()).status,502);
});
