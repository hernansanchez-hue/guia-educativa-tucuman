import {notFound} from 'next/navigation';
import {publicTrades,centerPath} from '@/lib/oficios/catalog.mjs';
import {tradeMetadata} from '@/lib/oficios/metadata';
import {TradeProfile} from '../../TradeProfile';
async function record(params){const {ciudad,centro}=await params,{centers,offerings}=publicTrades();const center=centers.find(c=>c.citySlug===ciudad&&c.slug===centro);if(!center)notFound();return {center,offerings:offerings.filter(o=>o.venueId===center.venueId)};}
export async function generateMetadata({params}){const {center:c}=await record(params);return tradeMetadata(c.name,c.intro,centerPath(c),c.image,c.indexable);}
export default async function Center({params}){return <TradeProfile {...await record(params)}/>;}
