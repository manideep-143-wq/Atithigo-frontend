// Sample people for the admin dashboard (demo data, not real users).
export const customers = [
  ['Ravi Kumar', 'customer@atithigo.demo', 14, '12 Aug 2026'], ['Ananya Reddy', 'ananya@example.com', 9, '3 Sep 2026'],
  ['Mohammed Faiz', 'faiz@example.com', 22, '19 Jun 2026'], ['Sneha Rao', 'sneha@example.com', 5, '28 Oct 2026'],
  ['Kiran Varma', 'kiran@example.com', 31, '2 May 2026'], ['Pooja Sharma', 'pooja@example.com', 2, '14 Nov 2026'],
].map(([name, email, orders, joined], i) => ({ id: i + 1, name, email, orders, joined, blocked: false }))
export const partners = [
  ['Imran Shaik', '+91 90000 00001', 'Bike', true, 412], ['Suresh Goud', '+91 90000 00002', 'Bike', true, 388],
  ['Anil Yadav', '+91 90000 00003', 'Scooter', false, 270], ['Rafi Khan', '+91 90000 00004', 'Bike', true, 195],
].map(([name, phone, vehicle, online, deliveries], i) => ({ id: i + 1, name, phone, vehicle, online, deliveries }))
export const TOTAL_CUSTOMERS = 1284 // sample platform-wide figure
