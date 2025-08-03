import React, { useState } from 'react';
import { Play, Clock, Eye, Filter } from 'lucide-react';
import { CompanyVideo } from '../types';

interface VideoGalleryProps {
  videos: CompanyVideo[];
  title?: string;
  showFilters?: boolean;
}

const VideoGallery: React.FC<VideoGalleryProps> = ({ 
  videos, 
  title = "Our Videos",
  showFilters = true 
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', ...Array.from(new Set(videos.map(v => v.category)))];

  const filteredVideos = selectedCategory === 'all' 
    ? videos 
    : videos.filter(video => video.category === selectedCategory);

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'company-intro': return 'Company Introduction';
      case 'conversion-process': return 'Conversion Process';
      case 'customer-testimonial': return 'Customer Stories';
      case 'product-demo': return 'Product Demos';
      default: return category.charAt(0).toUpperCase() + category.slice(1);
    }
  };

  const openVideo = (youtubeId: string) => {
    window.open(`https://www.youtube.com/watch?v=${youtubeId}`, '_blank');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
        
        {/* Category Filter */}
        {showFilters && (
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-400" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Videos' : getCategoryLabel(category)}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Videos Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVideos.map((video) => (
          <div 
            key={video.id} 
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            onClick={() => openVideo(video.youtubeId)}
          >
            {/* Video Thumbnail */}
            <div className="relative group">
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              
              {/* Play Button Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-white bg-opacity-90 rounded-full p-4 transform group-hover:scale-110 transition-transform duration-300">
                  <Play className="h-8 w-8 text-gray-800 ml-1" />
                </div>
              </div>

              {/* Duration Badge */}
              <div className="absolute bottom-3 right-3 bg-black bg-opacity-80 text-white px-2 py-1 rounded text-sm flex items-center space-x-1">
                <Clock className="h-3 w-3" />
                <span>{video.duration}</span>
              </div>

              {/* Category Badge */}
              <div className="absolute top-3 left-3 bg-emerald-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                {getCategoryLabel(video.category)}
              </div>
            </div>

            {/* Video Info */}
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                {video.title}
              </h3>
              <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                {video.description}
              </p>
              
              {/* Video Stats */}
              {video.views && (
                <div className="flex items-center text-gray-500 text-sm">
                  <Eye className="h-4 w-4 mr-1" />
                  <span>{video.views} views</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* No Videos Message */}
      {filteredVideos.length === 0 && (
        <div className="text-center py-12">
          <Play className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No videos found</h3>
          <p className="text-gray-600">Try selecting a different category</p>
        </div>
      )}
    </div>
  );
};

export default VideoGallery;