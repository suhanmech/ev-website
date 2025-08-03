import React, { useState } from 'react';
import { Image, Video, Filter, Calendar, Tag } from 'lucide-react';
import { GalleryItem } from '../types';

interface MediaGalleryProps {
  items: GalleryItem[];
  title?: string;
}

const MediaGallery: React.FC<MediaGalleryProps> = ({ 
  items, 
  title = "Media Gallery" 
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');

  const categories = ['all', ...Array.from(new Set(items.map(item => item.category)))];
  const types = ['all', 'image', 'video'];

  const filteredItems = items.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesType = selectedType === 'all' || item.type === selectedType;
    return matchesCategory && matchesType;
  });

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'product': return 'Products';
      case 'workshop': return 'Workshop';
      case 'conversion': return 'Conversions';
      case 'event': return 'Events';
      case 'behind-scenes': return 'Behind the Scenes';
      default: return category.charAt(0).toUpperCase() + category.slice(1);
    }
  };

  const openMedia = (item: GalleryItem) => {
    if (item.type === 'video') {
      window.open(item.url, '_blank');
    } else {
      // For images, you could implement a lightbox here
      window.open(item.url, '_blank');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
        
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex items-center space-x-2">
            <Tag className="h-5 w-5 text-gray-400" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : getCategoryLabel(category)}
                </option>
              ))}
            </select>
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-400" />
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            >
              {types.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Media' : type.charAt(0).toUpperCase() + type.slice(1) + 's'}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredItems.map((item) => (
          <div 
            key={item.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
            onClick={() => openMedia(item)}
          >
            {/* Media Preview */}
            <div className="relative h-48 overflow-hidden">
              <img
                src={item.thumbnail || item.url}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              
              {/* Media Type Indicator */}
              <div className="absolute top-3 left-3 bg-black bg-opacity-70 text-white p-2 rounded-full">
                {item.type === 'video' ? (
                  <Video className="h-4 w-4" />
                ) : (
                  <Image className="h-4 w-4" />
                )}
              </div>

              {/* Category Badge */}
              <div className="absolute top-3 right-3 bg-emerald-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                {getCategoryLabel(item.category)}
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="text-sm font-medium mb-1">
                    {item.type === 'video' ? 'Play Video' : 'View Image'}
                  </div>
                </div>
              </div>
            </div>

            {/* Media Info */}
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                {item.description}
              </p>
              
              {/* Date */}
              <div className="flex items-center text-gray-500 text-sm">
                <Calendar className="h-4 w-4 mr-1" />
                <span>{new Date(item.date).toLocaleDateString('en-IN')}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Items Message */}
      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <Image className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No media found</h3>
          <p className="text-gray-600">Try adjusting your filters</p>
        </div>
      )}
    </div>
  );
};

export default MediaGallery;