import {createPublicMetadata} from '../seo/public-metadata';
export function tradeMetadata(title,description,path,image,index){
  return {...createPublicMetadata({title,description,path,image}),robots:{index:index===true,follow:index===true}};
}
