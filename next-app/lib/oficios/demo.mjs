// Separate from the academic and commercial catalogs; these keys identify mock routes only.
export const demoCenter = Object.freeze({
  name:'Taller de Muestra GET', citySlug:'concepcion', cityName:'Concepción', slug:'taller-de-muestra-get',
  path:'/oficios/demo/concepcion/taller-de-muestra-get', image:'/assets/oficios/taller.webp',
  alt:'Banco de taller con herramientas de mano y luz natural.',
  intro:'Tres maneras de aprender haciendo. Un recorrido de muestra por el mundo de las instalaciones, el mantenimiento y la panadería.',
});
export const demoCourses = Object.freeze([
  {slug:'electricidad-domiciliaria',name:'Electricidad domiciliaria',area:'Instalaciones',image:'/assets/oficios/electricidad.webp',
   alt:'Herramientas aisladas, cables y un interruptor sobre una mesa de práctica.',
   intro:'Descubrí cómo se lee un plano eléctrico y cómo se organiza un banco de práctica.',
   skills:['Reconocer componentes de una instalación domiciliaria.','Interpretar símbolos y recorridos en un plano sencillo.','Distinguir materiales y medidas de prevención en un entorno de práctica.'],
   modules:['Lectura de planos y simbología','Herramientas y materiales','Observación de un tablero didáctico']},
  {slug:'refrigeracion',name:'Refrigeración',area:'Mantenimiento',image:'/assets/oficios/refrigeracion.webp',
   alt:'Manómetros de servicio junto a tuberías de cobre de refrigeración.',
   intro:'Seguí el recorrido del frío y conocé los componentes que intervienen en un equipo de refrigeración.',
   skills:['Reconocer las etapas del ciclo de refrigeración.','Identificar componentes y su función en el equipo.','Registrar observaciones de mantenimiento preventivo.'],
   modules:['El ciclo de refrigeración','Componentes y herramientas del taller','Lectura de un registro de mantenimiento']},
  {slug:'panaderia-artesanal',name:'Panadería artesanal',area:'Gastronomía',image:'/assets/oficios/panaderia.webp',
   alt:'Manos dando forma a una masa de pan en una mesada enharinada.',
   intro:'De la mezcla al horno: una introducción a las masas, los tiempos y los gestos de la panadería artesanal.',
   skills:['Relacionar ingredientes con la textura de la masa.','Reconocer las etapas de amasado, fermentación y formado.','Organizar una secuencia de elaboración en el obrador.'],
   modules:['Ingredientes y proporciones','Amasado, reposo y formado','Horneado y evaluación de la miga']},
]);
export const demoCoursePath = slug => demoCenter.path+'/capacitaciones/'+slug;
export const demoForCity = slug => slug === demoCenter.citySlug ? demoCenter : null;
