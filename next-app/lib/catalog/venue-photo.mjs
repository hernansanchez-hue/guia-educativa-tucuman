// Real photographs supplied for these territorial venues, not for the brand.
const photos = new Map([
 ['universidad-siglo-21-concepcion',{src:'/assets/sedes/siglo-21-concepcion.webp',alt:'Frente del Centro de Apoyo Universitario de Universidad Siglo 21 en Concepción, con su cartel verde.',width:1360,height:1020}],
 ['instituto-santa-barbara-concepcion',{src:'/assets/sedes/santa-barbara-concepcion.webp',alt:'Fachada del Instituto Santa Bárbara en Concepción, con el acceso bordó y el escudo junto a la puerta.',width:1360,height:764}],
]);
export const venuePhoto = id => photos.get(id);
