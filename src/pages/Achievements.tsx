import React from 'react';
import { Award, AlignCenterVertical as Certificate, Trophy, Star, Calendar, Building } from 'lucide-react';
import { useGoogleSheets } from '../hooks/useGoogleSheets';
import { Achievement, Event } from '../types';
import WhatsAppButton from '../components/WhatsAppButton';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const Achievements: React.FC = () => {
  const { data: achievements, loading: achievementsLoading, error: achievementsError, refetch: refetchAchievements } = useGoogleSheets<Achievement>('achievements');
  const { data: events, loading: eventsLoading, error: eventsError, refetch: refetchEvents } = useGoogleSheets<Event>('events');

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'award':
        return <Trophy className="h-6 w-6 text-yellow-500" />;
      case 'certification':
        return <Certificate className="h-6 w-6 text-blue-500" />;
      case 'milestone':
        return <Star className="h-6 w-6 text-purple-500" />;
      case 'recognition':
        return <Award className="h-6 w-6 text-emerald-500" />;
      default:
        return <Award className="h-6 w-6 text-gray-500" />;
    }
  };

  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case 'exhibition':
        return <Building className="h-5 w-5 text-blue-500" />;
      case 'workshop':
        return <Award className="h-5 w-5 text-green-500" />;
      case 'seminar':
        return <Star className="h-5 w-5 text-purple-500" />;
      case 'launch':
        return <Trophy className="h-5 w-5 text-yellow-500" />;
      case 'conference':
        return <Certificate className="h-5 w-5 text-red-500" />;
      default:
        return <Calendar className="h-5 w-5 text-gray-500" />;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const upcomingEvents = events.filter(event => event.status === 'upcoming');
  const completedEvents = events.filter(event => event.status === 'completed');

  if (achievementsLoading || eventsLoading) {
    return (
      <div className="pt-16 min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <LoadingSpinner message="Loading achievements and events..." />
        </div>
      </div>
    );
  }

  if (achievementsError || eventsError) {
    return (
      <div className="pt-16 min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <ErrorMessage 
            message={achievementsError || eventsError || 'Failed to load data'} 
            onRetry={() => {
              refetchAchievements();
              refetchEvents();
            }} 
          />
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
            Achievements & Events
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Celebrating our milestones, recognitions, and upcoming events in the electric vehicle industry
          </p>
        </div>

        {/* Achievements Section */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Achievements
            </h2>
            <p className="text-xl text-gray-600">
              Recognition and milestones that showcase our commitment to excellence
            </p>
          </div>

          {achievements.length === 0 ? (
            <LoadingSpinner message="Loading achievements..." />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {achievements.map((achievement) => (
                <div key={achievement.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  {achievement.image && (
                    <div className="relative h-48">
                      <img 
                        src={achievement.image} 
                        alt={achievement.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-full p-2">
                        {getCategoryIcon(achievement.category)}
                      </div>
                    </div>
                  )}
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${
                        achievement.category === 'award' ? 'bg-yellow-100 text-yellow-800' :
                        achievement.category === 'certification' ? 'bg-blue-100 text-blue-800' :
                        achievement.category === 'milestone' ? 'bg-purple-100 text-purple-800' :
                        'bg-emerald-100 text-emerald-800'
                      }`}>
                        {achievement.category}
                      </span>
                      <span className="text-sm text-gray-500">{achievement.date}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{achievement.title}</h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">{achievement.description}</p>
                    
                    {achievement.issuer && (
                      <div className="flex items-center text-sm text-gray-500">
                        <Building className="h-4 w-4 mr-2" />
                        <span>Issued by: {achievement.issuer}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Upcoming Events Section */}
        {upcomingEvents.length > 0 && (
          <section className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Upcoming Events
              </h2>
              <p className="text-xl text-gray-600">
                Join us at these exciting events and exhibitions
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl text-white overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="relative h-48 md:h-auto">
                      <img 
                        src={event.image} 
                        alt={event.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-semibold">
                        {event.status.toUpperCase()}
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center space-x-2 mb-3">
                        {getEventTypeIcon(event.type)}
                        <span className="text-sm font-medium uppercase tracking-wide">
                          {event.type}
                        </span>
                      </div>
                      
                      <h3 className="text-xl font-bold mb-3">{event.title}</h3>
                      <p className="text-emerald-100 mb-4 text-sm">{event.description}</p>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-2" />
                          <span>{formatDate(event.date)}</span>
                        </div>
                        <div className="flex items-center">
                          <Building className="h-4 w-4 mr-2" />
                          <span>{event.location}</span>
                        </div>
                      </div>

                      {event.highlights && (
                        <div className="mt-4">
                          <h4 className="font-semibold mb-2">Event Highlights:</h4>
                          <ul className="text-sm text-emerald-100 space-y-1">
                            {event.highlights.slice(0, 3).map((highlight, index) => (
                              <li key={index} className="flex items-start">
                                <span className="text-emerald-300 mr-2">•</span>
                                {highlight}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Past Events Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Past Events
            </h2>
            <p className="text-xl text-gray-600">
              Our participation in industry events and exhibitions
            </p>
          </div>

          {completedEvents.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600">No past events to display</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {completedEvents.map((event) => (
                <div key={event.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="relative h-48">
                    <img 
                      src={event.image} 
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-gray-800/80 backdrop-blur-sm rounded-full p-2">
                      {getEventTypeIcon(event.type)}
                    </div>
                    <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Completed
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${
                        event.type === 'exhibition' ? 'bg-blue-100 text-blue-800' :
                        event.type === 'workshop' ? 'bg-green-100 text-green-800' :
                        event.type === 'seminar' ? 'bg-purple-100 text-purple-800' :
                        event.type === 'launch' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {event.type}
                      </span>
                      <span className="text-sm text-gray-500">{formatDate(event.date)}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{event.title}</h3>
                    <p className="text-gray-600 mb-4 text-sm line-clamp-2">{event.description}</p>
                    
                    <div className="flex items-center text-sm text-gray-500 mb-4">
                      <Building className="h-4 w-4 mr-2" />
                      <span>{event.location}</span>
                    </div>

                    {event.highlights && (
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2 text-sm">Key Highlights:</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {event.highlights.slice(0, 2).map((highlight, index) => (
                            <li key={index} className="flex items-start">
                              <span className="text-emerald-500 mr-2">•</span>
                              {highlight}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl text-white p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Want to Collaborate?</h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-3xl mx-auto">
            Interested in partnering with us for events, workshops, or exhibitions? Let's work together to promote sustainable mobility.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <WhatsAppButton 
              message="Hi GreenVolt EV! I'm interested in collaborating for events and exhibitions. Please provide more information about partnership opportunities."
              className="bg-white text-emerald-600 py-4 px-8 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2 font-semibold"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Achievements;