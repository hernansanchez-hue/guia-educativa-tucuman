import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import test from 'node:test';
import {isPublicNavigationItemActive,navigationContent,resolvePublicNavigation} from '../app/data/publicSiteContent.js';

const visible=menu=>menu.items.filter(item=>item.visible!==false);

test('the shared public menu exposes Inicio, Instituciones Carreras and Oficios without Eventos',()=>{
 const items=visible(resolvePublicNavigation(navigationContent));
 assert.deepEqual(items.map(item=>item.label),['Inicio','Instituciones','Carreras','Oficios']);
 assert.deepEqual(items.map(item=>item.href),['/','/instituciones','/carreras','/oficios']);
 assert.equal(items.some(item=>['Admin','Administración'].includes(item.label)),false);
});

test('published legacy navigation is normalized through the shared public configuration',()=>{
 const menu=resolvePublicNavigation({id:'navigation',items:[{id:'eventos',label:'Eventos',href:'/eventos',visible:true}]});
 assert.deepEqual(visible(menu).map(item=>item.id),['inicio','instituciones','carreras','oficios']);
});

test('institution and career routes receive their corresponding active public navigation state',()=>{
 const items=resolvePublicNavigation(navigationContent).items;
 const active=(path,homeHref='/')=>items.filter(item=>isPublicNavigationItemActive(item,path,homeHref)).map(item=>item.id);
 assert.deepEqual(active('/instituciones'),['instituciones']);
 assert.deepEqual(active('/instituciones/universidad-siglo-21'),['instituciones']);
 assert.deepEqual(active('/carreras'),['carreras']);
 assert.deepEqual(active('/carreras/abogacia'),['carreras']);
 assert.deepEqual(active('/concepcion/universidad-siglo-21'),['instituciones']);
 assert.deepEqual(active('/concepcion/universidad-siglo-21/carreras/abogacia'),['carreras']);
 assert.deepEqual(active('/concepcion'),['inicio']);
 assert.deepEqual(active('/concepcion','/concepcion'),['inicio']);
 assert.deepEqual(active('/oficios'),['oficios']);
 assert.deepEqual(active('/oficios/demo/concepcion/taller-de-muestra-get'),['oficios']);
 assert.deepEqual(active('/eventos'),[]);
 assert.deepEqual(active('/eventos/un-evento'),[]);
});

test('Eventos and Nosotros keep their public routes',()=>{
 assert.equal(existsSync(new URL('../app/eventos/page.js',import.meta.url)),true);
 assert.equal(existsSync(new URL('../app/nosotros/page.js',import.meta.url)),true);
});
