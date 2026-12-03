// Single source of truth for business details. Update here only.
// Source: the business's Google Maps listing and supplied photos.
export const business = {
  name: 'Weatherford Tattoo Co.',
  category: 'Tattoo shop',
  street: '121 Greenwood Cut Off Rd Bldg3',
  city: 'Weatherford',
  region: 'TX',
  postalCode: '76088',
  phoneDisplay: '+1 682-290-5009',
  phoneHref: 'tel:+16822905009',
  // Booking happens on WhatsApp. The message below opens pre-filled and ready to send.
  whatsappNumber: '19367581151',
  facebook: 'https://www.facebook.com/p/Weatherford-Tattoo-Company-61578340625923/',
  hours: [
    { day: 'Monday', time: '2 – 10 pm' },
    { day: 'Tuesday', time: '2 – 10 pm' },
    { day: 'Wednesday', time: '2 – 10 pm' },
    { day: 'Thursday', time: '2 – 10 pm' },
    { day: 'Friday', time: '2 – 11 pm' },
    { day: 'Saturday', time: '2 – 11 pm' },
    { day: 'Sunday', time: '2 – 8 pm' }
  ]
}

export const whatsappMessage =
  `Hello ${business.name}! \u{1F44B} I'd like to book a tattoo appointment. ` +
  `Please let me know your next available dates and what you need from me (idea, size and placement). Thank you!`

export const whatsappHref =
  `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

export const fullAddress = `${business.street}, ${business.city}, ${business.region} ${business.postalCode}`
export const directionsHref =
  'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(`${business.name}, ${fullAddress}`)

// Styles inferred from the supplied portfolio photos and listing. Verify with the owner.
export const styles = [
  { title: 'Realism', text: 'Black and grey realism with depth, smooth shading and fine detail.' },
  { title: 'Portraits', text: 'Faces, figures and pet portraits rendered with care.' },
  { title: 'Fine Line', text: 'Delicate florals, lettering and illustrative line work.' },
  { title: 'Blackwork & Tribal', text: 'Solid black, bold graphic pieces and dotwork.' },
  { title: 'Traditional', text: 'Classic imagery with strong outlines and bold shading.' },
  { title: 'Colour', text: 'Vibrant colour pieces, including accents of red and gold tones.' },
  { title: 'Custom Designs', text: 'Custom, appointment-based work built around your idea.' },
  { title: 'Piercing', text: 'Body piercing offered alongside tattooing.' }
]

export const gallery = [
  { src: '/images/warrior-medusa.webp', alt: 'Black and grey warrior helmet and Medusa shield on an upper arm', w: 502, h: 685 },
  { src: '/images/moon-portrait.webp', alt: 'Fine-line crescent moon with a face, flowers and stars on a calf', w: 655, h: 710 },
  { src: '/images/lion-crown.webp', alt: 'Crowned lion head tattoo on an upper back', w: 655, h: 710 },
  { src: '/images/dog-portrait.webp', alt: 'Realistic portrait of a dog in a bow tie inside an ornate frame', w: 504, h: 685 },
  { src: '/images/spider-lily.webp', alt: 'Red ribbon with black spider lilies running down a spine', w: 670, h: 698 },
  { src: '/images/face-portrait.webp', alt: 'Black and grey realistic face portrait on a forearm', w: 504, h: 685 },
  { src: '/images/rose-dotwork.webp', alt: 'Dotwork rose with leaves and a crescent shape', w: 678, h: 710 },
  { src: '/images/skull-dice.webp', alt: 'Skull with dice and the words Life\u2019s a gamble on an upper arm', w: 544, h: 582 },
  { src: '/images/tribal-arm.webp', alt: 'Bold black tribal tattoo on an upper arm', w: 670, h: 698 },
  { src: '/images/military-forearm.webp', alt: 'Black and grey helicopter and military truck forearm tattoo', w: 504, h: 685 }
]