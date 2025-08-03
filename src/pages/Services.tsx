import React from 'react';
import { CheckCircle, Clock, Wrench, Battery, Zap, Truck } from 'lucide-react';
import { useGoogleSheets } from '../hooks/useGoogleSheets';
import { Service } from '../types';
import WhatsAppButton from '../components/WhatsAppButton';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const Services: React.FC = () => {
  const { data: services, loading, error, refetch } = useGoogleSheets<Service>('services');

  if (loading) {
    return (
      <div className="pt-16 min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <LoadingSpinner message="Loading services..." />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pt-16 min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <ErrorMessage message={error} onRetry={refetch} />
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center space-y-4 mb-16 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-50/50 to-green-50/50 rounded-2xl"></div>
          <div className="relative py-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              EV Conversion Services
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transform your petrol/diesel vehicle into an efficient electric vehicle with our professional conversion services
            </p>
          </div>
        </div>

        {/* Process Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-16 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-50/30 to-green-50/30 rounded-2xl"></div>
          <div className="relative">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Conversion Process</h2>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
              <div className="text-center">
                <div className="inline-flex p-4 bg-emerald-100 rounded-full mb-4">
                  <CheckCircle className="h-8 w-8 text-emerald-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">1. Consultation</h3>
                <p className="text-gray-600 text-sm">Free assessment of your vehicle and conversion requirements</p>
              </div>
              <div className="text-center">
                <div className="inline-flex p-4 bg-emerald-100 rounded-full mb-4">
                  <Wrench className="h-8 w-8 text-emerald-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">2. Planning</h3>
                <p className="text-gray-600 text-sm">Custom conversion plan with component selection and timeline</p>
              </div>
              <div className="text-center">
                <div className="inline-flex p-4 bg-emerald-100 rounded-full mb-4">
                  <Battery className="h-8 w-8 text-emerald-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">3. Installation</h3>
                <p className="text-gray-600 text-sm">Professional installation by certified technicians</p>
              </div>
              <div className="text-center">
                <div className="inline-flex p-4 bg-emerald-100 rounded-full mb-4">
                  <Truck className="h-8 w-8 text-emerald-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">4. Delivery</h3>
                <p className="text-gray-600 text-sm">Safe delivery and handover with complete documentation</p>
              </div>
              <div className="text-center">
                <div className="inline-flex p-4 bg-emerald-100 rounded-full mb-4">
                  <Zap className="h-8 w-8 text-emerald-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">5. Durability & Testing</h3>
                <p className="text-gray-600 text-sm">Comprehensive testing and quality assurance before delivery</p>
              </div>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        {services.length === 0 ? (
          <LoadingSpinner message="Loading services..." />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {services.map((service) => (
              <div key={service.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700">Price Range:</span>
                      <span className="text-lg font-bold text-emerald-600">{service.price}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700">Duration:</span>
                      <span className="text-sm text-gray-600 flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {service.duration}
                      </span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">What's Included:</h4>
                    <ul className="space-y-2">
                      {service.includes.map((item, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-start">
                          <CheckCircle className="h-4 w-4 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">Supported Vehicles:</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.vehicleTypes.map((vehicle, index) => (
                        <span key={index} className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">
                          {vehicle}
                        </span>
                      ))}
                    </div>
                  </div>

                  <WhatsAppButton 
                    message={`Hi Avyukti Motorz Limited! I'm interested in ${service.title}. Please provide more details and quotation.`}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Benefits Section */}
        <div className="bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl text-white p-8 md:p-12 mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Convert to Electric?</h2>
            <p className="text-xl text-emerald-100">Experience the benefits of electric mobility</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">₹0.5</div>
              <div className="text-emerald-100 mb-2">Per KM Running Cost</div>
              <div className="text-sm text-emerald-200">vs ₹3-4 for petrol vehicles</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">80%</div>
              <div className="text-emerald-100 mb-2">Lower Maintenance</div>
              <div className="text-sm text-emerald-200">Fewer moving parts, less wear</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">0</div>
              <div className="text-emerald-100 mb-2">Emissions</div>
              <div className="text-sm text-emerald-200">100% clean and green</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;