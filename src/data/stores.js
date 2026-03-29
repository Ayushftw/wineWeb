/** @type {{ id: string; label: string; address: string; phoneDisplay: string; phoneTel: string }[]} */
export const storeLocations = [
  {
    id: 'delhi',
    label: 'New Delhi – Connaught Place',
    address: 'Connaught Place, New Delhi, India',
    phoneDisplay: '+91 11 4000 1234',
    phoneTel: '+911140001234',
  },
  {
    id: 'mumbai',
    label: 'Mumbai – Bandra West',
    address: 'Bandra West, Mumbai, India',
    phoneDisplay: '+91 22 4000 5678',
    phoneTel: '+912240005678',
  },
  {
    id: 'bangalore',
    label: 'Bangalore – Indiranagar',
    address: 'Indiranagar, Bangalore, India',
    phoneDisplay: '+91 80 4000 9012',
    phoneTel: '+918040009012',
  },
  {
    id: 'kolkata',
    label: 'Kolkata – Park Street',
    address: 'Park Street, Kolkata, India',
    phoneDisplay: '+91 33 4000 3456',
    phoneTel: '+913340003456',
  },
]

export function storeMapEmbedUrl(address) {
  const q = encodeURIComponent(address)
  return `https://maps.google.com/maps?q=${q}&output=embed`
}

export function storeDirectionsUrl(address) {
  const dest = encodeURIComponent(address)
  return `https://www.google.com/maps/dir/?api=1&destination=${dest}`
}
