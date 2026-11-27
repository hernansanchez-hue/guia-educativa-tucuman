import {notFound} from 'next/navigation';
import {TradeProfile} from '@/app/oficios/TradeProfile';
import {demoCenter,demoCourses,demoCoursePath} from '@/lib/oficios/demo.mjs';
import {tradeMetadata} from '@/lib/oficios/metadata';
export const dynamicParams=false;
export const generateStaticParams=()=>demoCourses.map(o=>({oficio:o.slug}));
async function item(params){const {oficio}=await params;return demoCourses.find(o=>o.slug===oficio)??notFound();}
export async function generateMetadata({params}){const o=await item(params);return tradeMetadata(o.name+' · Capacitación de muestra',o.intro,demoCoursePath(o.slug),o.image,false);}
export default async function SampleTrade({params}){return <TradeProfile center={demoCenter} course={await item(params)} demo/>;}
