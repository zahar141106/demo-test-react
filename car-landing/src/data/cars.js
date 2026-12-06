const img = `${import.meta.env.BASE_URL}assets/car.jpg`;

const names = [
  'Mercedes-Benz C-Class', 'BMW X5', 'Audi A4', 'Toyota Camry',
  'Kia Rio', 'Tesla Model 3', 'Volkswagen Polo', 'Skoda Octavia',
  'Hyundai Solaris', 'Lada Vesta', 'Ford Focus', 'Mazda 6',
];

export const cars = Array.from({ length: 20 }, (_, i) => {
  const vin = `WDB 14003221A${String(33300 + i).padStart(5, '0')}`;
  const good = i % 3 === 0;
  return {
    id: i + 1,
    name: i === 3 ? 'No name' : names[i % names.length],
    vin,
    days: good ? '30/30' : `${(i % 30) + 1}/30`,
    daysLeft: '3 days left',
    status: good ? 'good' : 'normal',
    image: img,
  };
});