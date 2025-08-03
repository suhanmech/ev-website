export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  images: string[]; // Changed from single image to array of images
  category: string;
  specifications: string[];
  inStock: boolean;
  featured?: boolean;
  videoUrl?: string; // Optional product demo video
}

export interface Project {
  id: string;
  title: string;
  vehicleType: string;
  beforeImage: string;
  afterImage: string;
  description: string;
    battery: string;
    motor: string;
    range: string;
    topSpeed: string;
  testimonial?: {
    text: string;
    customer: string;
  };
}

export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  duration: string;
  includes: string[];
  vehicleTypes: string[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  category: 'award' | 'certification' | 'milestone' | 'recognition';
  image?: string;
  issuer?: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  type: 'exhibition' | 'workshop' | 'seminar' | 'launch' | 'conference';
  status: 'upcoming' | 'completed';
  image: string;
  highlights?: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  type: 'image' | 'video';
  url: string;
  thumbnail?: string;
  category: 'product' | 'workshop' | 'conversion' | 'event' | 'behind-scenes';
  date: string;
}

export interface CompanyVideo {
  id: string;
  title: string;
  description: string;
  youtubeId: string;
  thumbnail: string;
  category: 'company-intro' | 'conversion-process' | 'customer-testimonial' | 'product-demo';
  duration: string;
  views?: string;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishDate: string;
  category: string;
  tags: string[];
  image: string;
  readTime: string;
}

export interface BannerSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  ctaText: string;
  ctaLink: string;
  ctaType: 'internal' | 'external' | 'whatsapp';
}