// Datos del negocio.
// CONFIRMADO (Instagram / Google Maps / Uber Eats): dirección, Instagram, valet en fin de semana,
// pet friendly, "Pide x Uber o WhatsApp", calificación de Uber Eats.

export const site = {
  name: 'Rayito',
  fullName: 'Rayito Buena Vida Café',
  tagline: 'Reinventamos el desayuno mexicano',
  address: {
    street: 'Av. Panorama 1205',
    colonia: 'Valle del Campestre',
    cp: '37150',
    city: 'León de los Aldama, Gto.',
  },
  instagram: 'https://www.instagram.com/rayitocafe.mx/',
  instagramHandle: '@rayitocafe.mx',
  uberEats: 'https://www.ubereats.com/mx/search?q=Rayito%20Buena%20Vida',
  mapsLink: 'https://maps.app.goo.gl/oQ57B3XVEQnyPkdRA',
  mapsEmbed:
    'https://www.google.com/maps?q=Av.+Panorama+1205,+Valle+del+Campestre,+37150+Le%C3%B3n,+Gto.&output=embed',

  // EJEMPLO — confirmar con el negocio: número real de WhatsApp (la bio dice "Pide x WhatsApp" pero no muestra el número).
  whatsappNumber: '524770000000',
  whatsappDisplay: '477 000 0000',

  // Instagram dice "Lun–Dom 8:00 am – 2:30 pm"; Google Maps dice 8:00 – 4:00 pm.
  // EJEMPLO — confirmar con el negocio cuál es el horario vigente.
  hours: {
    label: 'Lunes a domingo',
    open: '8:00',
    close: '2:30 pm',
    openHour: 8,
    closeHour: 14.5,
  },
  valet: 'Valet parking los fines de semana',
  uberRating: '4.4',
  uberReviews: '180+',
}

export const waLink = (text = '') =>
  `https://wa.me/${site.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`
