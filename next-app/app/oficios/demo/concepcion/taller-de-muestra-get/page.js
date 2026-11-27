import {TradeProfile} from '@/app/oficios/TradeProfile';
import {demoCenter,demoCourses} from '@/lib/oficios/demo.mjs';
import {tradeMetadata} from '@/lib/oficios/metadata';
export const metadata=tradeMetadata(demoCenter.name+' · Demostración GET',demoCenter.intro,demoCenter.path,demoCenter.image,false);
export default function SampleCenter(){return <TradeProfile center={demoCenter} offerings={demoCourses} demo/>;}
