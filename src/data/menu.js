// Carta de Rayito.
// Nombres, descripciones y precios tomados de su tienda en Uber Eats ("RAYITO BUENA VIDA (Leon)", dic 2026).
// EJEMPLO — confirmar con el negocio: los precios de Uber Eats suelen ser más altos que en sucursal.
// Las etiquetas "sinCarne" son deducidas de la descripción — confirmar con cocina.
// "fav" = marcado como favorito / "Popular" en Uber Eats.

export const categories = [
  {
    id: 'almuerzos',
    name: 'Almuerzos Mexa',
    note: 'El desayuno mexicano, reinventado',
    image: import.meta.env.BASE_URL + 'images/omelette-suculento-mesa.jpg',
    imageAlt: 'Omelette de claras con espinaca, guacamole, ensalada y pan de masa madre en plato de peltre sobre mesa de azulejo verde',
    items: [
      { id: 'huevos-enamorados', name: 'Huevos Enamorados', price: 135, desc: 'Separados, pero brillando juntos. Salsa roja y verde. Servido con frijoles y queso.', sinCarne: true },
      { id: 'huevos-rancheros', name: 'Huevos Rancheros', price: 138, desc: 'Dos huevos estrellados sobre tortillas doraditas, bañados en nuestra salsa casera (roja o verde), con tocino encima. Con frijoles con queso.' },
      { id: 'omelette-cactus', name: 'Omelette Cactus', price: 178, desc: 'Relleno de queso y jamón de pavo, sobre un espejo de salsa de tomate rostizado, con aguacate, cebolla morada y frijoles.' },
      { id: 'enchiladas-suizas', name: 'Enchiladas Suizas', price: 189, desc: 'Bañadas en salsa suiza, rellenas de pollo, con chicharrón de queso, cilantro y cebolla.' },
      { id: 'omelette-suculento', name: 'Omelette Suculento', price: 168, desc: 'De puras claras con espinaca, relleno de champiñones al ajillo con panela. Con pan de masa madre, guacamole y ensalada.', fav: '#1 de ustedes', sinCarne: true },
      { id: 'omelette-suizo', name: 'Omelette Suizo', price: 150, desc: 'Relleno de panela, bañado en salsa suiza, queso de cabra, cilantro, cebolla y chicharrón de jalapeño. Frijoles a un lado.', sinCarne: true },
      { id: 'chilaquiles', name: 'Chilaquiles Clásicos', price: 138, desc: 'Tortilla clásica frita con frijol, queso fresco, crema, cilantro, cebolla morada y chicharrón de jalapeño.', sinCarne: true },
      { id: 'molletes', name: 'Molletes', price: 143, desc: 'Bolillo con frijoles refritos y queso gratinado.', sinCarne: true },
      { id: 'flautas', name: 'Flautas', price: 195, desc: 'Rellenas de papa, bañadas en salsa roja y verde.', sinCarne: true },
      { id: 'huevos-gusto', name: 'Huevos al Gusto', price: 138, desc: 'Dos huevos a la mexicana, revueltos o estrellados.', sinCarne: true },
    ],
  },
  {
    id: 'burritos',
    name: 'Burritos',
    note: 'Con papitas y mucho queso',
    image: import.meta.env.BASE_URL + 'images/burrito-papas.jpg',
    imageAlt: 'Burrito dorado partido a la mitad junto a papas fritas con chile',
    items: [
      { id: 'burrito-arrachera', name: 'Arrachera', price: 199, desc: 'Arrachera, pimientos, mix verde, espárragos, salsa macha y mix de quesos.', fav: '#3 de ustedes' },
      { id: 'burrito-pollo', name: 'Pollo', price: 195, desc: 'Pimientos, guacamole, mix verde y mix de quesos.', fav: '#2 de ustedes' },
      { id: 'burrito-chipotle', name: 'Pollo Chipotle', price: 195, desc: 'Pimientos, pollo, queso, mix verde y chipotle.' },
      { id: 'grilled-cheese', name: 'Grilled Cheese', price: 199, desc: 'Mix de quesos, salsa rostizada, tocino glaseado y jitomate bola.' },
    ],
  },
  {
    id: 'guisados',
    name: 'Guisados · arma tu plato',
    note: 'Tú eliges en qué va: taco o keka',
    image: import.meta.env.BASE_URL + 'images/tacos-guisado-peltre.jpg',
    imageAlt: 'Tres tacos de guisado en plato de peltre rojo sobre mesa de azulejo rojo al sol',
    choice: ['Taco', 'Keka'],
    items: [
      { id: 'g-prensado', name: 'Chicharrón prensado', price: 39, desc: 'Del bueno, para empezar con todo.' },
      { id: 'g-chicharron-verde', name: 'Chicharrón en salsa verde', price: 39, desc: 'Chicharrón duro guisado en salsa verde.' },
      { id: 'g-bistec', name: 'Bistec en salsa verde', price: 39, desc: 'Bistec guisado en salsa verde.', fav: 'Popular' },
      { id: 'g-deshebrada', name: 'Deshebrada', price: 39, desc: 'Deshebrada de res con rajas poblanas.' },
      { id: 'g-huevo-rojo', name: 'Huevo en salsa roja', price: 39, desc: 'Huevo guisado en salsa roja.', sinCarne: true },
      { id: 'g-picadillo', name: 'Picadillo', price: 39, desc: 'Picadillo de res con verdura.', fav: 'Popular' },
    ],
  },
  {
    id: 'dulce',
    name: 'Lo Dulce',
    note: 'Para la sobremesa (o para el desayuno, no juzgamos)',
    image: null,
    items: [
      { id: 'concha', name: 'Concha Rellena', price: 135, desc: 'Rellena de nata de mascarpone.', sinCarne: true },
      { id: 'pan-frances', name: 'Pan Francés', price: 169, desc: 'De masa madre con mascarpone y compota de frutos rojos.', fav: 'Popular', sinCarne: true },
      { id: 'panque', name: 'Panqué de Plátano', price: 150, desc: 'Con topping de mascarpone y plátano.', sinCarne: true },
      { id: 'fruta-yogurt', name: 'El de Fruta con Yogurt', price: 120, desc: 'Fruta con yogurt griego, miel y granola.', sinCarne: true },
      { id: 'avena', name: 'Avena Overnight', price: 145, desc: 'Avena hidratada con leche de almendra, yogurt griego, miel de agave, coco rallado, fresa, frambuesa y menta.', sinCarne: true },
    ],
  },
  {
    id: 'nubes',
    name: 'Nubes (foams)',
    note: 'Base con leche deslactosada y una nube encima',
    image: import.meta.env.BASE_URL + 'images/nube-cocoa-avellana.jpg',
    imageAlt: 'Vaso de latte de avellana con nube de cocoa y cacao nibs, con calcomanías de Rayito',
    items: [
      { id: 'nube-coco-matcha', name: 'Nube de coco con matcha', price: 139, desc: 'Base de matcha con nube sabor coco. Topping de coco tostado.', sinCarne: true },
      { id: 'nube-miel-chai', name: 'Nube de miel con chai', price: 139, desc: 'Base de chai con nube de miel de abeja. Topping crumble de lotus.', sinCarne: true },
      { id: 'nube-vainilla', name: 'Nube de vainilla con latte de caramelo', price: 139, desc: 'Base de latte caramelo con nube de vainilla. Topping de canela.', fav: 'Popular', sinCarne: true },
      { id: 'nube-cajeta', name: 'Nube de cajeta con latte clásico', price: 139, desc: 'Base de latte clásico con nube sabor cajeta. Topping de dulce de leche.', sinCarne: true },
      { id: 'nube-cocoa', name: 'Nube de cocoa con latte de avellana', price: 139, desc: 'Base de latte avellana con nube de cocoa y topping de cacao nibs.', sinCarne: true },
    ],
  },
  {
    id: 'cafe',
    name: 'Cafetería clásica',
    note: 'Lo de siempre, bien hecho',
    image: import.meta.env.BASE_URL + 'images/lattes-portavasos.jpg',
    imageAlt: 'Dos lattes fríos con popote rojo sobre portavasos verdes de Rayito en mesa de azulejo rojo',
    items: [
      { id: 'americano', name: 'Americano', price: 59, desc: 'Espresso y agua.', sinCarne: true },
      { id: 'espresso', name: 'Espresso', price: 48, desc: 'Shot con crema dorada y sabor intenso.', sinCarne: true },
      { id: 'capuccino', name: 'Capuccino', price: 70, desc: 'Espresso, leche vaporizada y espuma de leche.', fav: 'Popular', sinCarne: true },
      { id: 'latte', name: 'Latte Clásico', price: 69, desc: 'Espresso vertido sobre leche y hielo.', sinCarne: true },
      { id: 'frappe', name: 'Frappé Clásico', price: 79, desc: 'Café frío licuado con hielo, como debe ser.', sinCarne: true },
    ],
  },
  {
    id: 'especiales',
    name: 'Bebidas especiales',
    note: 'Green Lab',
    image: null,
    items: [
      { id: 'matcha', name: 'Matcha Clásico', price: 79, desc: 'Té matcha japonés, ya endulzado con stevia.', sinCarne: true },
      { id: 'pink-matcha', name: 'Pink Matcha', price: 99, desc: 'Matcha con compota de fresa. Sólo frío.', sinCarne: true },
      { id: 'chai', name: 'Chai', price: 79, desc: 'Té chai con mezcla de especias aromáticas.', sinCarne: true },
      { id: 'datiliciuss', name: 'Datiliciuss', price: 99, desc: 'Latte de café con dátil. Sólo frío.', sinCarne: true },
    ],
  },
  {
    id: 'smoothies',
    name: 'Smoothies',
    note: 'Con leche de almendra',
    image: import.meta.env.BASE_URL + 'images/mango.jpg',
    imageAlt: 'Mango cortado en cubos, brillante',
    items: [
      { id: 'mango-meneado', name: 'Mango Meneado', price: 99, desc: 'Yogurt griego, mango, guayaba y coco tostado, con leche de almendra.', sinCarne: true },
      { id: 'marachula', name: 'Marachula', price: 99, desc: 'Maracuyá, guayaba y naranja.', sinCarne: true },
      { id: 'banacao', name: 'Banacao', price: 99, desc: 'Plátano, cocoa, crema de cacahuate, shot de café y crunch de cacao, con leche de almendra.', fav: '100% lo recomienda', sinCarne: true },
      { id: 'chata', name: 'Chata', price: 99, desc: 'Horchata, canela y shot de café.', sinCarne: true },
    ],
  },
  {
    id: 'jugos',
    name: 'Jugos',
    note: 'Recién hechos',
    image: null,
    items: [
      { id: 'naranja', name: 'Naranja', price: 65, desc: 'Cítrico y refrescante.', sinCarne: true },
      { id: 'jugo-verde', name: 'Jugo Verde', price: 69, desc: 'De frutas y verduras.', sinCarne: true },
      { id: 'freski-love', name: 'Freski Love', price: 75, desc: 'Naranja, kiwi y frutos rojos.', sinCarne: true },
    ],
  },
]

export const allItems = categories.flatMap((c) =>
  c.items.map((i) => ({ ...i, categoryId: c.id, categoryName: c.name, choice: c.choice }))
)

export const findItem = (id) => allItems.find((i) => i.id === id)

export const money = (n) => `$${n.toLocaleString('es-MX')}`
