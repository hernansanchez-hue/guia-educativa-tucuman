import {notFound} from 'next/navigation';
import {publicTrades,offeringPath} from '@/lib/oficios/catalog.mjs';
import {tradeMetadata} from '@/lib/oficios/metadata';
import {TradeProfile} from '@/app/oficios/TradeProfile';
async function record(params){const {ciudad,centro,oficio}=await params;const course=publicTrades().offerings.find(o=>o.citySlug===ciudad&&o.center.slug===centro&&o.slug===oficio);if(!course)notFound();return course;}
export async function generateMetadata({params}){const o=await record(params);return tradeMetadata(o.name,o.intro,offeringPath(o),o.image,o.center.indexable&&o.indexable);}
export default async function Course({params}){const course=await record(params);return <TradeProfile center={course.center} course={course}/>;}
