import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Wrench, Leaf, Award, Users, ShoppingBag, Trophy, Calendar, Play, User, MapPin, Battery, Gauge } from 'lucide-react';
import { useGoogleSheets } from '../hooks/useGoogleSheets';
import { Product, Event, CompanyVideo, BannerSlide, Project, GalleryItem } from '../types';
import ProductImageGallery from '../components/ProductImageGallery';
import VideoGallery from '../components/VideoGallery';
import BannerSlider from '../components/BannerSlider';
import MediaGallery from '../components/MediaGallery';
import AddToCartButton from '../components/AddToCartButton';
import WhatsAppButton from '../components/WhatsAppButton';
import LoadingSpinner from '../components/LoadingSpinner';

const Home: React.FC = () => {
  const { data: products } = useGoogleSheets<Product>('products');
  const { data: events } = useGoogleSheets<Event>('events');
  const { data: companyVideos } = useGoogleSheets<CompanyVideo>('companyVideos');
  const { data: bannerSlides, loading: bannerLoading } = useGoogleSheets<BannerSlide>('bannerSlides');
  const { data: projects } = useGoogleSheets<Project>('projects');
  const { data: mediaGallery } = useGoogleSheets<GalleryItem>('mediaGallery');

  const featuredProducts = products.filter(product => product.featured);
  const upcomingEvents = events.filter(event => event.status === 'upcoming').slice(0, 2);
  const featuredVideos = companyVideos.slice(0, 3);
  const recentProjects = projects.slice(0, 3);

  return (
    <div className="pt-16">
      {/* Hero Banner Slider */}
      <section className="relative bg-gradient-to-br from-emerald-50 to-green-100 overflow-hidden">
        <div className="absolute inset-0 bg-white/40"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          {bannerLoading ? (
            <div className="h-96 md:h-[500px] lg:h-[600px] flex items-center justify-center">
              <LoadingSpinner message="Loading banner..." />
            </div>
          ) : (
            <BannerSlider slides={bannerSlides} />
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-50/50 to-green-50/50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Why Choose Avyukti Motorz Limited?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're committed to providing the best EV solutions with professional service and quality products
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow bg-white/80 backdrop-blur-sm">
              <div className="inline-flex p-4 bg-emerald-100 rounded-full mb-4">
                <Wrench className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Professional Manufacturing</h3>
              <p className="text-gray-600">Advanced manufacturing services with certified technicians and quality assurance</p>
            </div>

            <div className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow bg-white/80 backdrop-blur-sm">
              <div className="inline-flex p-4 bg-emerald-100 rounded-full mb-4">
                <Award className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Quality Products</h3>
              <p className="text-gray-600">Premium EV components from trusted manufacturers with extended warranties</p>
            </div>

            <div className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow bg-white/80 backdrop-blur-sm">
              <div className="inline-flex p-4 bg-emerald-100 rounded-full mb-4">
                <Users className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Customer Support</h3>
              <p className="text-gray-600">24/7 customer support and maintenance services for all your EV needs</p>
            </div>

            <div className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow bg-white/80 backdrop-blur-sm">
              <div className="inline-flex p-4 bg-emerald-100 rounded-full mb-4">
                <Leaf className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Sustainable Solutions</h3>
              <p className="text-gray-600">Contribute to a cleaner environment with zero-emission electric vehicles</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Products and Services */}
      <section className="py-20 bg-gray-50 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-100/50 to-emerald-50/50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Our Products and Services
              </h2>
              <p className="text-xl text-gray-600">
                Comprehensive EV solutions for all your mobility needs
              </p>
            </div>
            <Link 
              to="/products"
              className="hidden sm:flex items-center space-x-2 text-emerald-600 hover:text-emerald-700 font-semibold"
            >
              <span>View All Products</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* E-Shuttle, Golf Cart, Fork Lift, Stacker, Cycle */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative h-48">
                <img
                  src="https://images.pexels.com/photos/5835359/pexels-photo-5835359.jpeg?auto=compress&cs=tinysrgb&w=500"
                  alt="E-Shuttle and Commercial Vehicles"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Commercial
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Commercial Vehicles</h3>
                <p className="text-gray-600 mb-4">E-Shuttle, Golf Cart, Fork Lift, Stacker, Electric Cycles</p>
                <WhatsAppButton 
                  message="Hi Avyukti Motorz Limited! I'm interested in commercial electric vehicles. Please provide more details."
                  className="w-full bg-emerald-600 text-white py-3 px-6 rounded-lg hover:bg-emerald-700 transition-colors flex items-center justify-center space-x-2 font-semibold"
                />
              </div>
            </div>

            {/* Agri based UTV */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative h-48">
                <img
                  src="https://images.pexels.com/photos/2116475/pexels-photo-2116475.jpeg?auto=compress&cs=tinysrgb&w=500"
                  alt="Agricultural UTV"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Agriculture
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Agricultural UTV</h3>
                <p className="text-gray-600 mb-4">Electric Utility Task Vehicles for agricultural applications</p>
                <WhatsAppButton 
                  message="Hi Avyukti Motorz Limited! I'm interested in agricultural electric UTV. Please provide more details."
                  className="w-full bg-emerald-600 text-white py-3 px-6 rounded-lg hover:bg-emerald-700 transition-colors flex items-center justify-center space-x-2 font-semibold"
                />
              </div>
            </div>

            {/* EV Conversion Kits */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative h-48">
                <img
                  src="https://images.pexels.com/photos/7869365/pexels-photo-7869365.jpeg?auto=compress&cs=tinysrgb&w=500"
                  alt="EV Conversion Kits"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Conversion
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">EV Conversion Kits</h3>
                <p className="text-gray-600 mb-4">Complete kits for converting petrol/diesel vehicles to electric</p>
                <WhatsAppButton 
                  message="Hi Avyukti Motorz Limited! I'm interested in EV conversion kits. Please provide more details."
                  className="w-full bg-emerald-600 text-white py-3 px-6 rounded-lg hover:bg-emerald-700 transition-colors flex items-center justify-center space-x-2 font-semibold"
                />
              </div>
            </div>

            {/* College Projects & Technical Guidance */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative h-48">
                <img
                  src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=500"
                  alt="College Projects"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Education
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">College Projects</h3>
                <p className="text-gray-600 mb-4">Technical guidance and conversions for college projects</p>
                <WhatsAppButton 
                  message="Hi Avyukti Motorz Limited! I'm interested in technical guidance for college projects. Please provide more details."
                  className="w-full bg-emerald-600 text-white py-3 px-6 rounded-lg hover:bg-emerald-700 transition-colors flex items-center justify-center space-x-2 font-semibold"
                />
              </div>
            </div>

            {/* Batteries */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative h-48">
                <img
                  src="https://images.pexels.com/photos/8358103/pexels-photo-8358103.jpeg?auto=compress&cs=tinysrgb&w=500"
                  alt="EV Batteries"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Batteries
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Battery Solutions</h3>
                <p className="text-gray-600 mb-4">Lithium Ion, LiFePO4, Lead Acid, Prismatic, Aluminum Ion cells</p>
                <WhatsAppButton 
                  message="Hi Avyukti Motorz Limited! I'm interested in battery solutions. Please provide more details."
                  className="w-full bg-emerald-600 text-white py-3 px-6 rounded-lg hover:bg-emerald-700 transition-colors flex items-center justify-center space-x-2 font-semibold"
                />
              </div>
            </div>

            {/* Other Spares */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative h-48">
                <img
                  src="https://images.pexels.com/photos/159298/gears-cogs-machine-machinery-159298.jpeg?auto=compress&cs=tinysrgb&w=500"
                  alt="EV Spares"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-gray-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Spares
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Other Spares</h3>
                <p className="text-gray-600 mb-4">Controllers, chargers, motors, and other EV components</p>
                <WhatsAppButton 
                  message="Hi Avyukti Motorz Limited! I'm interested in EV spare parts. Please provide more details."
                  className="w-full bg-emerald-600 text-white py-3 px-6 rounded-lg hover:bg-emerald-700 transition-colors flex items-center justify-center space-x-2 font-semibold"
                />
              </div>
            </div>
          </div>

          <div className="text-center mt-12 sm:hidden">
            <Link 
              to="/products"
              className="inline-flex items-center space-x-2 text-emerald-600 hover:text-emerald-700 font-semibold"
            >
              <span>View All Products</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-50/50 to-green-50/50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              About Us
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our journey, manufacturing processes, and commitment to sustainable mobility
            </p>
          </div>

          {featuredVideos.length === 0 ? (
            <LoadingSpinner message="Loading videos..." />
          ) : (
            <VideoGallery videos={featuredVideos} showFilters={false} />
          )}

          <div className="text-center mt-12">
            <button 
              onClick={() => window.open('https://www.youtube.com/@avyuktimotorz', '_blank')}
              className="inline-flex items-center space-x-2 bg-red-600 text-white px-8 py-4 rounded-lg hover:bg-red-700 transition-colors font-semibold"
            >
              <Play className="h-5 w-5" />
              <span>Visit Our YouTube Channel</span>
            </button>
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-20 bg-gray-50 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-100/50 to-emerald-50/50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Meet Our Founders
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Visionary leaders driving the future of electric mobility
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative h-64">
                <img
                  src="https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=500"
                  alt="Founder 1"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Founder Name</h3>
                <p className="text-emerald-600 font-medium mb-3">CEO & Co-Founder</p>
                <p className="text-gray-600 text-sm">Visionary leader with 15+ years in automotive industry, driving innovation in electric mobility solutions.</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative h-64">
                <img
                  src="https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=500"
                  alt="Founder 2"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Founder Name</h3>
                <p className="text-emerald-600 font-medium mb-3">CTO & Co-Founder</p>
                <p className="text-gray-600 text-sm">Technical expert specializing in EV technology and sustainable engineering solutions.</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative h-64">
                <img
                  src="https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=500"
                  alt="Founder 3"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Founder Name</h3>
                <p className="text-emerald-600 font-medium mb-3">COO & Co-Founder</p>
                <p className="text-gray-600 text-sm">Operations specialist ensuring quality and efficiency in all manufacturing processes.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects and Event Consultation */}
      <section className="py-20 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-50/50 to-green-50/50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Projects & Event Consultation
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our successful projects and upcoming events
            </p>
          </div>

          {/* Recent Projects */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Recent Projects</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {recentProjects.map((project) => (
                <div key={project.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="relative h-48">
                    <img 
                      src={project.afterImage} 
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {project.vehicleType}
                    </div>
                  </div>
                  <div className="p-6">
                    <h4 className="text-lg font-bold text-gray-900 mb-2">{project.title}</h4>
                    <p className="text-gray-600 mb-4 text-sm">{project.description}</p>
                    <div className="grid grid-cols-2 gap-2 text-xs text-gray-500">
                      <div className="flex items-center">
                        <Battery className="h-3 w-3 mr-1" />
                        <span>{project.range}</span>
                      </div>
                      <div className="flex items-center">
                        <Gauge className="h-3 w-3 mr-1" />
                        <span>{project.topSpeed}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link 
                to="/projects"
                className="inline-flex items-center space-x-2 text-emerald-600 hover:text-emerald-700 font-semibold"
              >
                <span>View All Projects</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-gray-50 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-100/50 to-emerald-50/50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Our Gallery
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our collection of projects, manufacturing processes, and company events
            </p>
          </div>

          {mediaGallery.length === 0 ? (
            <LoadingSpinner message="Loading gallery..." />
          ) : (
            <MediaGallery items={mediaGallery.slice(0, 8)} />
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-emerald-600 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-700/50 to-green-700/50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Ready for Your Consultation?
              </h2>
              <p className="text-xl text-emerald-100 max-w-3xl mx-auto">
                Join thousands of satisfied customers who have made the switch to clean, efficient electric vehicles. 
                Contact us today for a free consultation!
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <WhatsAppButton 
                message="Hi Avyukti Motorz Limited! I'm interested in your EV solutions. Please provide more information."
                className="bg-white text-emerald-600 py-4 px-8 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2 font-semibold"
              />
              <Link 
                to="/contact"
                className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-emerald-600 transition-colors flex items-center justify-center space-x-2 font-semibold"
              >
                <span>Get Quote</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;