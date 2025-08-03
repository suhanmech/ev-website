import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, User, Clock, Tag, ArrowLeft, Share2 } from 'lucide-react';
import { useGoogleSheets } from '../hooks/useGoogleSheets';
import { BlogPost as BlogPostType } from '../types';
import WhatsAppButton from '../components/WhatsAppButton';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const BlogPost: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: blogPosts, loading, error, refetch } = useGoogleSheets<BlogPostType>('blogPosts');
  
  const post = blogPosts.find(p => p.id === id);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const handleShare = () => {
    if (!post) return;
    const shareText = `Check out this article: ${post.title}`;
    const shareUrl = window.location.href;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${shareText}\n\n${shareUrl}`)}`;
    window.open(whatsappUrl, '_blank');
  };

  // Convert markdown-style content to HTML (basic implementation)
  const formatContent = (content: string) => {
    return content
      .split('\n\n')
      .map((paragraph, index) => {
        if (paragraph.startsWith('# ')) {
          return `<h1 key="${index}" class="text-3xl font-bold text-gray-900 mb-6 mt-8">${paragraph.substring(2)}</h1>`;
        } else if (paragraph.startsWith('## ')) {
          return `<h2 key="${index}" class="text-2xl font-bold text-gray-900 mb-4 mt-6">${paragraph.substring(3)}</h2>`;
        } else if (paragraph.startsWith('### ')) {
          return `<h3 key="${index}" class="text-xl font-bold text-gray-900 mb-3 mt-5">${paragraph.substring(4)}</h3>`;
        } else if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
          return `<p key="${index}" class="text-gray-700 mb-4 leading-relaxed"><strong>${paragraph.slice(2, -2)}</strong></p>`;
        } else if (paragraph.includes('**')) {
          const formatted = paragraph.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
          return `<p key="${index}" class="text-gray-700 mb-4 leading-relaxed">${formatted}</p>`;
        } else if (paragraph.startsWith('- ')) {
          const items = paragraph.split('\n').map(item => 
            item.startsWith('- ') ? `<li class="mb-2">${item.substring(2)}</li>` : item
          ).join('');
          return `<ul key="${index}" class="list-disc list-inside text-gray-700 mb-4 space-y-2">${items}</ul>`;
        } else {
          return `<p key="${index}" class="text-gray-700 mb-4 leading-relaxed">${paragraph}</p>`;
        }
      })
      .join('');
  };

  if (loading) {
    return (
      <div className="pt-16 min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <LoadingSpinner message="Loading blog post..." />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pt-16 min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <ErrorMessage message={error} onRetry={refetch} />
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="pt-16 min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center py-16">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Article Not Found</h1>
            <p className="text-xl text-gray-600 mb-8">
              The article you're looking for doesn't exist or has been moved.
            </p>
            <Link 
              to="/blog"
              className="inline-flex items-center space-x-2 bg-emerald-600 text-white px-8 py-4 rounded-lg hover:bg-emerald-700 transition-colors font-semibold"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Blog</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <Link 
          to="/blog"
          className="inline-flex items-center space-x-2 text-emerald-600 hover:text-emerald-700 font-medium mb-8"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to Blog</span>
        </Link>

        {/* Article Header */}
        <article className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Featured Image */}
          <div className="relative h-64 md:h-80">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-semibold inline-block mb-4">
                {post.category}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {post.title}
              </h1>
            </div>
          </div>

          {/* Article Meta */}
          <div className="p-6 md:p-8 border-b border-gray-200">
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 mb-4">
              <div className="flex items-center">
                <User className="h-4 w-4 mr-2" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                <span>{formatDate(post.publishDate)}</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2" />
                <span>{post.readTime}</span>
              </div>
              <button
                onClick={handleShare}
                className="flex items-center text-emerald-600 hover:text-emerald-700"
              >
                <Share2 className="h-4 w-4 mr-2" />
                <span>Share</span>
              </button>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-emerald-100 text-emerald-700"
                >
                  <Tag className="h-3 w-3 mr-1" />
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Article Content */}
          <div className="p-6 md:p-8">
            <div className="prose prose-lg max-w-none">
              <div 
                dangerouslySetInnerHTML={{ 
                  __html: formatContent(post.content) 
                }} 
              />
            </div>
          </div>

          {/* Article Footer */}
          <div className="p-6 md:p-8 bg-gray-50 border-t border-gray-200">
            <div className="text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Need Help with EV Conversion?
              </h3>
              <p className="text-gray-600 mb-6">
                Our experts are here to help you with your electric vehicle conversion needs.
              </p>
              <WhatsAppButton 
                message={`Hi GreenVolt EV! I read your article "${post.title}" and I'm interested in learning more about EV conversion.`}
                className="bg-green-500 text-white py-3 px-8 rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center space-x-2 font-semibold mx-auto"
              />
            </div>
          </div>
        </article>

        {/* Related Articles */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {blogPosts
              .filter(p => p.id !== post.id && p.category === post.category)
              .slice(0, 2)
              .map((relatedPost) => (
                <Link
                  key={relatedPost.id}
                  to={`/blog/${relatedPost.id}`}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <div className="h-32">
                    <img
                      src={relatedPost.image}
                      alt={relatedPost.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">
                      {relatedPost.title}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {relatedPost.excerpt}
                    </p>
                    <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
                      <span>{formatDate(relatedPost.publishDate)}</span>
                      <span>{relatedPost.readTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPost;