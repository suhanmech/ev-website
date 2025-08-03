import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'EV Hub Motor 250W',
    price: 3999,
    originalPrice: 4999,
    description: 'High torque hub motor perfect for e-scooters and lightweight vehicles',
    images: [
      'https://images.pexels.com/photos/7869365/pexels-photo-7869365.jpeg?auto=compress&cs=tinysrgb&w=500',
      'https://images.pexels.com/photos/159298/gears-cogs-machine-machinery-159298.jpeg?auto=compress&cs=tinysrgb&w=500',
      'https://images.pexels.com/photos/7869368/pexels-photo-7869368.jpeg?auto=compress&cs=tinysrgb&w=500',
      'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'Motors',
    specifications: [
      'Power: 250W',
      'Voltage: 24V/36V/48V',
      'Wheel Size: 16"-18"',
      'Max Speed: 25 km/h'
    ],
    inStock: true,
    featured: true,
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
  },
  {
    id: '2',
    name: 'Lithium Battery Pack 48V 20Ah',
    price: 15999,
    originalPrice: 18999,
    description: 'High-capacity lithium battery pack with advanced BMS protection',
    images: [
      'https://images.pexels.com/photos/8358103/pexels-photo-8358103.jpeg?auto=compress&cs=tinysrgb&w=500',
      'https://images.pexels.com/photos/7869365/pexels-photo-7869365.jpeg?auto=compress&cs=tinysrgb&w=500',
      'https://images.pexels.com/photos/7869368/pexels-photo-7869368.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'Batteries',
    specifications: [
      'Capacity: 48V 20Ah',
      'Range: 60-80 km',
      'Charging Time: 4-6 hours',
      'Cycle Life: 1000+ cycles'
    ],
    inStock: true,
    featured: true
  },
  {
    id: '3',
    name: 'BLDC Motor Controller',
    price: 2499,
    description: 'Advanced brushless DC motor controller with regenerative braking',
    images: [
      'https://images.pexels.com/photos/159298/gears-cogs-machine-machinery-159298.jpeg?auto=compress&cs=tinysrgb&w=500',
      'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=500',
      'https://images.pexels.com/photos/7869365/pexels-photo-7869365.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'Controllers',
    specifications: [
      'Current: 30A',
      'Voltage: 48V',
      'Regenerative Braking',
      'Overcurrent Protection'
    ],
    inStock: true
  },
  {
    id: '4',
    name: 'EV Conversion Kit - Scooter',
    price: 25999,
    originalPrice: 29999,
    description: 'Complete conversion kit for petrol scooters to electric',
    images: [
      'https://images.pexels.com/photos/5835359/pexels-photo-5835359.jpeg?auto=compress&cs=tinysrgb&w=500',
      'https://images.pexels.com/photos/8358103/pexels-photo-8358103.jpeg?auto=compress&cs=tinysrgb&w=500',
      'https://images.pexels.com/photos/7869365/pexels-photo-7869365.jpeg?auto=compress&cs=tinysrgb&w=500',
      'https://images.pexels.com/photos/159298/gears-cogs-machine-machinery-159298.jpeg?auto=compress&cs=tinysrgb&w=500',
      'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'Conversion Kits',
    specifications: [
      'Motor: 1000W BLDC',
      'Battery: 48V 25Ah',
      'Range: 70-90 km',
      'Installation Guide Included'
    ],
    inStock: true,
    featured: true,
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
  },
  {
    id: '5',
    name: 'Fast Charger 48V 5A',
    price: 1899,
    description: 'High-efficiency fast charger with smart charging technology',
    images: [
      'https://images.pexels.com/photos/7869368/pexels-photo-7869368.jpeg?auto=compress&cs=tinysrgb&w=500',
      'https://images.pexels.com/photos/8358103/pexels-photo-8358103.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'Chargers',
    specifications: [
      'Output: 48V 5A',
      'Input: 220V AC',
      'Smart Charging',
      'LED Status Indicators'
    ],
    inStock: true
  },
  {
    id: '6',
    name: 'Digital Display Meter',
    price: 899,
    description: 'LCD display showing speed, battery level, and trip information',
    images: [
      'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=500',
      'https://images.pexels.com/photos/159298/gears-cogs-machine-machinery-159298.jpeg?auto=compress&cs=tinysrgb&w=500',
      'https://images.pexels.com/photos/7869365/pexels-photo-7869365.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'Accessories',
    specifications: [
      'Display: LCD',
      'Shows: Speed, Battery, Distance',
      'Waterproof: IP65',
      'Easy Installation'
    ],
    inStock: true
  }
];