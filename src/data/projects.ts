import { Project } from '../types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'Honda Activa to Electric Conversion',
    vehicleType: 'Scooter',
    beforeImage: 'https://images.pexels.com/photos/2116475/pexels-photo-2116475.jpeg?auto=compress&cs=tinysrgb&w=500',
    afterImage: 'https://images.pexels.com/photos/5835359/pexels-photo-5835359.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Complete conversion of Honda Activa 125cc to electric drive system with 70km range',
    specs: {
      battery: '48V 25Ah Lithium',
      motor: '1000W BLDC Hub Motor',
      range: '70 km',
      topSpeed: '45 km/h'
    },
    testimonial: {
      text: 'Amazing transformation! My daily commute is now cost-effective and eco-friendly.',
      customer: 'Rajesh Kumar, Bangalore'
    }
  },
  {
    id: '2',
    title: 'TVS Jupiter Electric Makeover',
    vehicleType: 'Scooter',
    beforeImage: 'https://images.pexels.com/photos/1119796/pexels-photo-1119796.jpeg?auto=compress&cs=tinysrgb&w=500',
    afterImage: 'https://images.pexels.com/photos/8358104/pexels-photo-8358104.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Professional conversion with advanced battery management system and regenerative braking',
    specs: {
      battery: '48V 30Ah Lithium',
      motor: '1200W Mid-Drive Motor',
      range: '85 km',
      topSpeed: '50 km/h'
    },
    testimonial: {
      text: 'Excellent service and quality work. The performance exceeded my expectations!',
      customer: 'Priya Sharma, Chennai'
    }
  },
  {
    id: '3',
    title: 'Royal Enfield Electric Project',
    vehicleType: 'Motorcycle',
    beforeImage: 'https://images.pexels.com/photos/2116475/pexels-photo-2116475.jpeg?auto=compress&cs=tinysrgb&w=500',
    afterImage: 'https://images.pexels.com/photos/2116475/pexels-photo-2116475.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Custom electric conversion maintaining the classic Royal Enfield aesthetics',
    specs: {
      battery: '72V 40Ah Lithium',
      motor: '3000W BLDC Motor',
      range: '120 km',
      topSpeed: '80 km/h'
    }
  }
];