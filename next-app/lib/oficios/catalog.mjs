// The public reader accepts published territorial projections, not CRM credentials or demo fixtures.
// centers reference venueId + citySlug; offerings reference venueId + trainingProgramId.
export const tradesCatalog = Object.freeze({centers:[],programs:[],offerings:[]});
export const isTradeDemoPath = path => /^\/oficios\/demo(?:\/|$)/i.test(String(path).split(/[?#]/,1)[0]);
const published = row => row?.vertical==='oficios' && row.status==='published' && row.visible!==false && !row.demo;
const part = s => typeof s==='string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s);
const norm = s => String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
export function publicTrades(source=tradesCatalog) {
  const centers=source.centers.filter(c=>published(c)&&part(c.slug)&&part(c.citySlug)&&c.citySlug!=='demo'&&c.venueId&&c.name);
  const byVenue=new Map(centers.map(c=>[c.venueId,c]));
  const programs=new Map(source.programs.filter(p=>published(p)&&p.id&&p.name).map(p=>[p.id,p]));
  const offerings=source.offerings.filter(o=>published(o)&&part(o.slug)&&part(o.citySlug)&&o.id&&programs.has(o.trainingProgramId)&&byVenue.get(o.venueId)?.citySlug===o.citySlug)
    .map(o=>({...programs.get(o.trainingProgramId),...o,name:programs.get(o.trainingProgramId).name,center:byVenue.get(o.venueId)}));
  return {centers:centers.map(c=>({...c,offeringCount:offerings.filter(o=>o.venueId===c.venueId).length})),offerings};
}
export const centerPath = c => '/oficios/'+c.citySlug+'/'+c.slug;
export const offeringPath = o => centerPath(o.center)+'/capacitaciones/'+o.slug;
export function browseTrades(view,filters={},source=tradesCatalog) {
  const {centers,offerings}=publicTrades(source);
  const matches=o=>(!filters.category||o.category===filters.category)&&(!filters.modality||o.modality===filters.modality)&&(!filters.duration||o.durationBand===filters.duration);
  const local=c=>!filters.city||c.citySlug===filters.city;
  const term=norm(filters.q);
  if(view==='capacitaciones')return offerings.filter(o=>local(o)&&matches(o)&&norm([o.name,o.center.name,o.category].join(' ')).includes(term));
  return centers.filter(c=>{if(!local(c))return false;const options=offerings.filter(o=>o.venueId===c.venueId&&matches(o));
    return (!(filters.category||filters.modality||filters.duration)||options.length>0)&&norm([c.name,...options.map(o=>o.name)].join(' ')).includes(term);});
}
