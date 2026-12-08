// Sample Hyderabad data. ETAs are illustrative estimates, not guarantees.
const U = (id) => `https://images.unsplash.com/${id}?w=800`
export const restaurants = [
  { id: 1, name: 'Paradise Biryani', area: 'Secunderabad',  cuisines: ['Biryani', 'Indian'],     rating: 4.5, distanceKm: 2.1, prepMin: 12, pickupMin: 5, travelMin: 9,  deliveryFee: 30, open: true,  image: U('photo-1563379091339-03b21ab4a4f8') },
  { id: 2, name: 'Chutneys',         area: 'Jubilee Hills', cuisines: ['South Indian', 'Indian'], rating: 4.4, distanceKm: 3.4, prepMin: 10, pickupMin: 6, travelMin: 12, deliveryFee: 35, open: true,  image: U('photo-1630383249896-424e482df921') },
  { id: 3, name: 'Pizza Corner',     area: 'Madhapur',      cuisines: ['Pizza'],                  rating: 4.2, distanceKm: 6.8, prepMin: 18, pickupMin: 7, travelMin: 20, deliveryFee: 50, open: true,  image: U('photo-1513104890138-7c749659a591') },
  { id: 4, name: 'Green Bowl',       area: 'Gachibowli',    cuisines: ['Healthy', 'Beverages'],   rating: 4.6, distanceKm: 4.0, prepMin: 10, pickupMin: 5, travelMin: 14, deliveryFee: 40, open: false, image: U('photo-1512621776951-a57141f2eefd') },
  { id: 5, name: 'Burger Barn',      area: 'Kondapur',      cuisines: ['Burgers'],                rating: 4.1, distanceKm: 1.6, prepMin: 10, pickupMin: 4, travelMin: 8,  deliveryFee: 25, open: true,  image: U('photo-1568901346375-23c9450c58cd') },
  { id: 6, name: 'Wok & Roll',       area: 'Banjara Hills', cuisines: ['Chinese'],                rating: 4.3, distanceKm: 5.2, prepMin: 15, pickupMin: 6, travelMin: 16, deliveryFee: 45, open: true,  image: U('photo-1585032226651-759b368d7246') },
  { id: 7, name: 'Sweet Tooth',      area: 'Kukatpally',    cuisines: ['Desserts', 'Beverages'],  rating: 4.7, distanceKm: 2.8, prepMin: 8,  pickupMin: 5, travelMin: 10, deliveryFee: 30, open: true,  image: U('photo-1551024601-bec78aea704b') },
]
export const totalEta = (r) => r.prepMin + r.pickupMin + r.travelMin
export const CATEGORIES = ['Indian', 'Biryani', 'Pizza', 'Burgers', 'Chinese', 'South Indian', 'Desserts', 'Beverages', 'Healthy']
