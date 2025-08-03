import { Service } from '../types';

export const services: Service[] = [
  {
    id: '1',
    title: 'Scooter to Electric Conversion',
    description: 'Complete conversion of your petrol scooter to electric with professional installation',
    price: '₹25,000 - ₹40,000',
    duration: '2-3 days',
    includes: [
      'Motor installation',
      'Battery pack setup',
      'Controller wiring',
      '1 year warranty',
      'Test drive & training'
    ],
    vehicleTypes: ['Honda Activa', 'TVS Jupiter', 'Suzuki Access', 'Hero Maestro']
  },
  {
    id: '2',
    title: 'Motorcycle Electric Conversion',
    description: 'Transform your motorcycle into a powerful electric machine',
    price: '₹50,000 - ₹80,000',
    duration: '5-7 days',
    includes: [
      'High-power motor installation',
      'Advanced battery system',
      'Custom controller setup',
      '2 year warranty',
      'Performance optimization'
    ],
    vehicleTypes: ['Royal Enfield', 'Bajaj Pulsar', 'KTM Duke', 'Honda CB']
  },
  {
    id: '3',
    title: 'Car Electric Conversion',
    description: 'Professional electric conversion for small cars and hatchbacks',
    price: '₹1,50,000 - ₹2,50,000',
    duration: '10-15 days',
    includes: [
      'Complete drivetrain replacement',
      'High-capacity battery pack',
      'Charging infrastructure',
      '3 year warranty',
      'Registration assistance'
    ],
    vehicleTypes: ['Maruti 800', 'Hyundai i10', 'Tata Nano', 'Custom Projects']
  }
];