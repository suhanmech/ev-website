import React from 'react';
import { useGoogleSheets } from '../hooks/useGoogleSheets';
import { GalleryItem } from '../types';
import MediaGallery from '../components/MediaGallery';
import WhatsAppButton from '../components/WhatsAppButton';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const Gallery: React.FC = () => {
  const { data: mediaGallery, loading, error, refetch } = useGoogleSheets<GalleryItem>('mediaGallery');

  if (loading) {
    return (
      <div className="pt-16 min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <LoadingSpinner message="Loading gallery..." />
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
        <div className="text-center space-y-4 mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Media Gallery
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our collection of images and videos showcasing our EV conversion projects, 
            workshop processes, and company events
          </p>
        </div>

        {/* Media Gallery Component */}
        <MediaGallery items={mediaGallery} />

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl text-white p-8 md:p-12 text-center mt-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Want to Feature in Our Gallery?</h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-3xl mx-auto">
            Convert your vehicle to electric and become part of our success stories. 
            We love showcasing our customers' transformations!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <WhatsAppButton 
              message="Hi GreenVolt EV! I'm interested in converting my vehicle to electric and would love to be featured in your gallery."
              className="bg-white text-emerald-600 py-4 px-8 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2 font-semibold"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;