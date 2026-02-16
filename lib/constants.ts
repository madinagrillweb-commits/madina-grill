export const RESTAURANT = {
  name: 'Madina Grill',
  tagline: 'Compact halal grill takeaway — steak, ribs, wings & burgers. Local delivery available.',
  address: '135 Cannon St Rd, London E1 2LX',
  phone: '020 3645 3232',
  menuUrl: 'https://mggrill.co.uk',
  priceRange: '£10–20',
  map: {
    lat: 51.513148861346714,
    lng: -0.061612667916859376,
    label: 'Madina Grill, 135 Cannon St Rd, London E1 2LX',
  },
  social: {
    facebook: 'https://www.facebook.com/MadinaGrillLDN',
    tiktok: 'https://www.tiktok.com/@madinagrillcannonst',
    instagram: 'https://www.instagram.com/madinagrillldn/',
    twitter: 'https://twitter.com/madinagrill',
    tripadvisor: 'https://www.tripadvisor.co.uk/Restaurant_Review-g186338-d5113045-Reviews-Madina_Grill-London_England.html',
  },
  reviews: {
    google: 'https://www.google.com/maps/search/?api=1&query=Madina+Grill+135+Cannon+St+Rd+London+E1+2LX',
    tripadvisor: 'https://www.tripadvisor.co.uk/Restaurant_Review-g186338-d5113045-Reviews-Madina_Grill-London_England.html',
  },
  services: ['Vegetarian options', 'Kids\' menu', 'Local delivery'],
  hours: [
    { day: 'Monday', hours: '3–11 pm' },
    { day: 'Tuesday', hours: '12–11 pm' },
    { day: 'Wednesday', hours: '12–11 pm' },
    { day: 'Thursday', hours: '12–11 pm' },
    { day: 'Friday', hours: '12–11 pm' },
    { day: 'Saturday', hours: '12–11 pm' },
    { day: 'Sunday', hours: '12–11 pm' },
  ],
} as const;
