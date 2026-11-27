import Image from 'next/image';
import Link from 'next/link';
import {demoForCity,demoCourses} from '../../lib/oficios/demo.mjs';
import {browseTrades,centerPath} from '../../lib/oficios/catalog.mjs';
import './trades.css';

export function TradePhoto({item,hero=false,label='Imagen ilustrativa',sizes='(max-width: 700px) 92vw, 40vw'}) {
  if(!item.image)return null;
  return <div className="tr-photo"><Image src={item.image} alt={item.alt||''} width={1320} height={880} sizes={sizes} loading={hero?'eager':'lazy'} fetchPriority={hero?'high':undefined}/>{label&&<span className="tr-photo-note">{label}</span>}</div>;
}
export function CenterCard({center,demo=false}) {
  const count=demo?demoCourses.length:center.offeringCount;
  return <Link className="tr-center-card" href={demo?center.path:centerPath(center)} prefetch={false}>
    <TradePhoto item={center} label={demo?'Imagen ilustrativa':null}/>
    <div className="tr-card-copy">{demo&&<span className="tr-tag">Demostración GET</span>}<small className="tr-over">{center.cityName} · Formación laboral</small><h3>{center.name}</h3><p>{center.intro}</p>{count>0&&<small>{count} {demo?'capacitaciones de ejemplo':count===1?'capacitación publicada':'capacitaciones publicadas'}</small>}<span className="tr-cta">Explorar oficios <span aria-hidden="true">↗</span></span></div>
  </Link>;
}
export function JoinCenter(){return <Link className="tr-link" href="/contacto">Sumar mi centro a GET <span aria-hidden="true">↗</span></Link>;}
export function CityTrades({city}){
  const centers=browseTrades('centros',{city:city.slug}),demo=demoForCity(city.slug);
  return <section id="oficios" className="tr-zone tr-city wrap" aria-labelledby="tr-city-title">
    <small className="tr-over">Formación para el trabajo</small><h2 id="tr-city-title">Formación en oficios<span className="tr-dot">.</span></h2>
    <p className="tr-intro">Descubrí dónde aprender un oficio y desarrollar habilidades prácticas en {city.name}.</p>
    {centers.map(center=><CenterCard key={center.venueId} center={center}/>)}
    {demo&&<><CenterCard center={demo} demo/><Link className="tr-link tr-under" href="/oficios">Ver el directorio provincial de oficios →</Link></>}
    {!demo&&!centers.length&&<div className="tr-empty"><div><strong>Próximamente, centros de formación en {city.name}.</strong><p>Todavía no hay centros publicados en esta ciudad.</p></div><JoinCenter/></div>}
  </section>;
}
