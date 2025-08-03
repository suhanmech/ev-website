import React from 'react';
import { ArrowRight, Battery, Zap, Gauge, MapPin } from 'lucide-react';
import { useGoogleSheets } from '../hooks/useGoogleSheets';
import { Project } from '../types';
import WhatsAppButton from '../components/WhatsAppButton';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const Projects: React.FC = () => {
  const { data: projects, loading, error, refetch } = useGoogleSheets<Project>('projects');

  if (loading) {
    return (
      <div className="pt-16 min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <LoadingSpinner message="Loading projects..." />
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
              Our EV Conversion Projects
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover amazing transformations we've completed for our satisfied customers
            </p>
          </div>
        </div>

        {/* Projects Grid */}
        {projects.length === 0 ? (
          <LoadingSpinner message="Loading projects..." />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {projects.map((project) => (
              <div key={project.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                {/* Before/After Images */}
                <div className="grid grid-cols-2">
                  <div className="relative">
                    <img 
                      src={project.beforeImage} 
                      alt={`${project.title} - Before`}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-gray-800 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Before
                    </div>
                  </div>
                  <div className="relative">
                    <img 
                      src={project.afterImage} 
                      alt={`${project.title} - After`}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      After
                    </div>
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">{project.title}</h3>
                    <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium">
                      {project.vehicleType}
                    </span>
                  </div>

                  <p className="text-gray-600 mb-6">{project.description}</p>

                  {/* Specifications */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center space-x-3">
                      <Battery className="h-5 w-5 text-emerald-600" />
                      <div>
                        <div className="text-sm text-gray-500">Battery</div>
                        <div className="font-semibold text-gray-900">{project.battery}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Zap className="h-5 w-5 text-emerald-600" />
                      <div>
                        <div className="text-sm text-gray-500">Motor</div>
                        <div className="font-semibold text-gray-900">{project.motor}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <MapPin className="h-5 w-5 text-emerald-600" />
                      <div>
                        <div className="text-sm text-gray-500">Range</div>
                        <div className="font-semibold text-gray-900">{project.range}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Gauge className="h-5 w-5 text-emerald-600" />
                      <div>
                        <div className="text-sm text-gray-500">Top Speed</div>
                        <div className="font-semibold text-gray-900">{project.topSpeed}</div>
                      </div>
                    </div>
                  </div>

                  {/* Testimonial */}
                  {project.testimonial && (
                    <div className="bg-emerald-50 rounded-lg p-4 mb-6">
                      <blockquote className="text-emerald-800 italic mb-2">
                        "{project.testimonial.text}"
                      </blockquote>
                      <cite className="text-emerald-600 font-semibold text-sm">
                        - {project.testimonial.customer}
                      </cite>
                    </div>
                  )}

                  <WhatsAppButton 
                    message={`Hi Avyukti Motorz Limited! I saw your ${project.title} project and I'm interested in a similar conversion for my vehicle. Please provide more details.`}
                    className="w-full bg-emerald-600 text-white py-3 px-6 rounded-lg hover:bg-emerald-700 transition-colors flex items-center justify-center space-x-2 font-semibold"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Stats Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-16 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-50/30 to-green-50/30 rounded-2xl"></div>
          <div className="relative">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Project Statistics</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-emerald-600 mb-2">500+</div>
                <div className="text-gray-600">Successful Conversions</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-emerald-600 mb-2">98%</div>
                <div className="text-gray-600">Customer Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-emerald-600 mb-2">50,000+</div>
                <div className="text-gray-600">KM Driven Electric</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-emerald-600 mb-2">5 Tons</div>
                <div className="text-gray-600">CO₂ Saved</div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl text-white p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready for Your Consultation?</h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-3xl mx-auto">
            Join our growing community of electric vehicle owners. Get a free consultation and quote for your vehicle conversion.
          </p>
          <WhatsAppButton 
            message="Hi Avyukti Motorz Limited! I'm interested in converting my vehicle to electric. Please provide a free consultation and quote."
            className="bg-white text-emerald-600 py-4 px-8 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2 font-semibold mx-auto"
          />
        </div>
      </div>
    </div>
  );
};

export default Projects;