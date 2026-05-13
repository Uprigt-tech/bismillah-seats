const productsData = [
  {
    id: 's1',
    name: 'Custom Bike Seat Cover',
    price: 400,
    priceLabel: 'Starting From ₹400',
    category: 'Bike Services',
    image: './assets/service-bike.png',
    description: 'Custom modifications and premium stitching for all bike models.'
  },
  {
    id: 's2',
    name: 'Luxury Car Seat Covers',
    price: 4500,
    priceLabel: 'Starting From ₹4,500',
    category: 'Car Services',
    image: './assets/service-car.png',
    description: 'Premium leather and synthetic interior upholstery with custom fit.'
  },
  {
    id: 's3',
    name: 'Petrol Tank Cover',
    price: 350,
    priceLabel: 'Starting From ₹350',
    category: 'Bike Accessories',
    image: './assets/service-tank.png',
    description: 'Durable and stylish tank covers with perfect fit for bikes & scooters.'
  },
  {
    id: 's4',
    name: 'Custom School Bags',
    price: 800,
    priceLabel: 'Starting From ₹800',
    category: 'Bag Works',
    image: './assets/service-schoolbag.png',
    description: 'Bespoke school bag design and stitching according to customer requirements.'
  },
  {
    id: 's5',
    name: 'Ready-made School Bags (Wholesale)',
    price: 300,
    priceLabel: 'Wholesale Pricing',
    category: 'Bag Works',
    image: './assets/service-schoolbag.png',
    description: 'Bulk supply of quality ready-made school bags at competitive prices.'
  },
  {
    id: 's6',
    name: 'Custom Interior Upholstery',
    price: 2000,
    priceLabel: 'Call for Quote',
    category: 'Car Services',
    image: './assets/service-car.png',
    description: 'Full interior customization including doors, dashboard, and ceiling.'
  },
  {
    id: 's7',
    name: 'Sofa Reworks & Rebuilt',
    price: 1500,
    priceLabel: 'Starting From ₹1,500',
    category: 'Sofa Services',
    image: './assets/service-sofa.png',
    description: 'Complete sofa rebuilding and reupholstery with premium materials. Restore your old sofa to brand new condition.'
  }
];

const formatPrice = (price) => {
  return `₹${price.toLocaleString('en-IN')}`;
};
