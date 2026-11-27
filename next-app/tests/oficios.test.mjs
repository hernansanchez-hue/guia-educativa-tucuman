import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {publicTrades,browseTrades,isTradeDemoPath,centerPath,offeringPath} from '../lib/oficios/catalog.mjs';
import {demoCenter,demoCourses,demoForCity,demoCoursePath} from '../lib/oficios/demo.mjs';
import {publicPath,safeEvent} from '../lib/analytics/public-tracking.mjs';
import {getVersionedPublicCatalogEntries} from '../lib/catalog/versioned-public-catalog.mjs';
const catalog=getVersionedPublicCatalogEntries();
const cities=catalog.filter(e=>e.moduleId==='cities'&&e.payload._kind==='city').map(e=>e.payload.data.slug);
test('27 ciudades: muestra exclusiva de Concepción y cero centros reales agregados',()=>{
  assert.equal(new Set(cities).size,27);
  assert.deepEqual(cities.filter(demoForCity),['concepcion']);
  for(const city of cities)assert.deepEqual(browseTrades('centros',{city}),[]);
  assert.deepEqual(publicTrades(),{centers:[],offerings:[]});
  assert.equal(JSON.stringify(catalog).includes('taller-de-muestra-get'),false);
});
test('la muestra no ingresa a la medición ni siquiera con una lista permisiva',()=>{
  assert.equal(demoCourses.length,3);
  for(const path of [demoCenter.path,...demoCourses.map(o=>demoCoursePath(o.slug))]){
    assert.ok(isTradeDemoPath(path+'?campaign=utm'));
    assert.equal(publicPath(path,new Set([path])),null);
    assert.equal(safeEvent('generate_lead',path,new Set([path])),null);
  }
  assert.equal(isTradeDemoPath('/oficios'),false);
  const view=readFileSync(new URL('../app/oficios/TradeProfile.js',import.meta.url),'utf8');
  assert.doesNotMatch(view,/<form|<input|fetch\(|wa\.me|api\/public-inquiries|data-get-/);
  for(const s of [demoCenter,...demoCourses]){const path=new URL('../public'+s.image,import.meta.url);assert.equal(readFileSync(path).subarray(8,12).toString(),'WEBP');}
});
test('directorio real: publicación y pertenencia territorial, búsquedas y filtros sin usar planes para dar visibilidad',()=>{
  const base={vertical:'oficios',status:'published'};
  const center={...base,venueId:'test-venue',citySlug:'monteros',cityName:'Monteros',slug:'taller-prueba',name:'Taller',plan:'Básico'};
  const program={...base,id:'test-program',name:'Capacitación técnica'};
  const offer={...base,venueId:center.venueId,citySlug:'monteros',id:'test-offer',trainingProgramId:program.id,slug:'tecnica',category:'Oficio',modality:'Presencial',durationBand:'Corta'};
  const sample={centers:[center,{...center,venueId:'x',demo:true}],programs:[program],offerings:[offer,{...offer,id:'cruzada',citySlug:'concepcion'},{...offer,status:'draft'},{...offer,vertical:'carreras'},{...offer,trainingProgramId:'inexistente'},{...offer,venueId:'sin-sede',citySlug:undefined}]};
  const rows=browseTrades('capacitaciones',{city:'monteros',q:'tecnica',category:'Oficio',duration:'Corta',modality:'Presencial'},sample);
  assert.equal(rows.length,1);assert.equal(rows[0].id,'test-offer');assert.equal(offeringPath(rows[0]),centerPath(center)+'/capacitaciones/tecnica');
  assert.equal(browseTrades('centros',{q:'técnica'},sample)[0].offeringCount,1);
  assert.deepEqual(browseTrades('centros',{modality:'Virtual'},sample),[]);
  assert.deepEqual(browseTrades('capacitaciones',{city:'concepcion'},sample),[]);
});
