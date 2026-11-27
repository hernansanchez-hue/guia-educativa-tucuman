import Link from 'next/link';
import {browseTrades,publicTrades,offeringPath} from '../../lib/oficios/catalog.mjs';
import {demoCenter} from '../../lib/oficios/demo.mjs';
import {createPublicMetadata} from '../../lib/seo/public-metadata';
import {CenterCard,JoinCenter} from './TradeCards';
const title='Formación en oficios en Tucumán';
export async function generateMetadata({searchParams}){
  const query=await searchParams;
  return {...createPublicMetadata({title,description:'Explorá los centros de formación laboral y las capacitaciones por ciudad.',path:'/oficios'}),robots:{index:publicTrades().centers.length>0&&!Object.keys(query).length,follow:true}};
}
const labels={ciudad:'Ciudad',categoria:'Categoría',modalidad:'Modalidad',duracion:'Duración'};
function filtersFrom(query){return Object.fromEntries(['buscar','ciudad','categoria','modalidad','duracion'].map(k=>[k,typeof query[k]==='string'?query[k].trim().slice(0,100):'']));}
export default async function TradesDirectory({searchParams}){
  const query=await searchParams, f=filtersFrom(query),courses=query.vista==='capacitaciones', view=courses?'capacitaciones':'centros';
  const source=publicTrades(), rows=browseTrades(view,{city:f.ciudad,category:f.categoria,modality:f.modalidad,duration:f.duracion,q:f.buscar});
  const available=courses?source.offerings.length:source.centers.length,values=key=>[...new Set(source.offerings.map(o=>o[key]).filter(Boolean))].sort().map(x=>[x,x]);
  const options={ciudad:[...new Map(source.centers.map(c=>[c.citySlug,c.cityName]))],categoria:values('category'),modalidad:values('modality'),duracion:values('durationBand')};
  const tab=type=>{const p=new URLSearchParams(Object.entries(f).filter(([,v])=>v));if(type==='capacitaciones')p.set('vista',type);return '/oficios'+(p.size?'?'+p:'');};
  return <main className="tr-zone tr-main"><small className="tr-over">Guía provincial · Formación para el trabajo</small><h1>Explorá los oficios<span className="tr-dot">.</span></h1><p className="tr-intro">Un oficio empieza por saber dónde aprenderlo. Conocé los centros y las propuestas de formación laboral de Tucumán.</p>
    <nav className="tr-tabs" aria-label="Explorar el directorio">{[['centros','Centros'],['capacitaciones','Capacitaciones']].map(([key,label])=><Link key={key} href={tab(key)} scroll={false} aria-current={view===key?'page':undefined}>{label}</Link>)}</nav>
    {available>1&&<form action="/oficios" role="search" aria-label="Buscar en Oficios" className="tr-filters"><input type="hidden" name="vista" value={view}/><label>Buscar<input type="search" name="buscar" defaultValue={f.buscar} maxLength={100}/></label>{Object.entries(options).filter(([,list])=>list.length>1).map(([k,list])=><label key={k}>{labels[k]}<select name={k} defaultValue={f[k]}><option value="">Todas las opciones</option>{list.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>)}<button>Aplicar</button></form>}
    <section aria-label={courses?'Capacitaciones publicadas':'Centros publicados'}>{!rows.length?<div className="tr-empty"><div><strong>{available?'Sin coincidencias':courses?'Todavía no hay capacitaciones reales publicadas.':'Todavía no hay centros reales publicados.'}</strong><p>{available?'Probá con otra búsqueda.':'Estamos preparando el directorio para incorporar propuestas verificadas.'}</p></div>{available?<Link className="tr-link" href={courses?'/oficios?vista=capacitaciones':'/oficios'}>Quitar filtros</Link>:<JoinCenter/>}</div>:rows.map(row=>courses?<Link className="tr-row" href={offeringPath(row)} key={row.id}>{row.name} · {row.center.name} ↗</Link>:<CenterCard key={row.venueId} center={row}/>)}</section>
    <section className="tr-sample" aria-labelledby="tr-sample-title"><small className="tr-over">Fuera del directorio · Muestra comercial</small><h2 id="tr-sample-title">Así se presenta un centro en GET<span className="tr-dot">.</span></h2><p>Recorré un perfil ficticio de Concepción. Sus capacitaciones no son inscripciones ni resultados de búsqueda.</p><CenterCard center={demoCenter} demo/></section></main>;
}
