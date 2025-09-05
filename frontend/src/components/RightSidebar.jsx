import React from 'react';
import { Calendar, Award, ExternalLink, Clock, MapPin, Building2 } from 'lucide-react';

const RightSidebar = ({ recommendations }) => {
  return (
    <div className="space-y-6">
      {/* Upcoming Events */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
          <Calendar className="w-5 h-5 mr-2 text-green-600" />
          Upcoming Events
        </h3>
        <div className="space-y-3">
          {[
            { title: 'Tech Career Fair', date: 'Tomorrow, 10:00 AM', attendees: 245 },
            { title: 'Resume Workshop', date: 'Friday, 2:00 PM', attendees: 89 },
            { title: 'Networking Mixer', date: 'Next Week', attendees: 156 }
          ].map((event, index) => (
            <div key={index} className="border-l-4 border-blue-500 pl-3">
              <div className="font-medium text-sm text-gray-900">{event.title}</div>
              <div className="text-xs text-gray-600 flex items-center mt-1">
                <Clock className="w-3 h-3 mr-1" />
                {event.date}
              </div>
              <div className="text-xs text-gray-500 mt-1">{event.attendees} attending</div>
            </div>
          ))}
        </div>
        <button className="w-full mt-4 text-blue-600 text-sm font-semibold hover:bg-blue-50 py-2 rounded-lg transition-colors">
          View All Events
        </button>
      </div>

      {/* Featured Internships */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
          <Award className="w-5 h-5 mr-2 text-yellow-600" />
          Featured Opportunities
        </h3>
        <div className="space-y-4">
          {recommendations.slice(0, 3).map((internship, index) => (
            <div key={index} className="border border-gray-100 rounded-lg p-3 hover:border-blue-200 transition-colors cursor-pointer">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-sm text-gray-900 truncate">{internship.title}</h4>
                  <p className="text-xs text-gray-600 mt-1">{internship.employer?.employer_profile?.company_name || 'Company'}</p>
                  <div className="flex items-center text-xs text-gray-500 mt-2">
                    <MapPin className="w-3 h-3 mr-1" />
                    <span className="truncate">{internship.location}</span>
                  </div>
                  {internship.match_score && (
                    <div className="mt-2">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {internship.match_score}% Match
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        <button className="w-full mt-4 text-blue-600 text-sm font-semibold hover:bg-blue-50 py-2 rounded-lg transition-colors flex items-center justify-center">
          View All Opportunities
          <ExternalLink className="w-4 h-4 ml-1" />
        </button>
      </div>

      {/* Industry News */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <h3 className="font-semibold text-gray-900 mb-4">Industry News</h3>
        <div className="space-y-3">
          {[
            { title: 'Tech hiring surge continues in 2025', time: '2h ago' },
            { title: 'Remote internships become the new norm', time: '5h ago' },
            { title: 'AI skills in high demand for interns', time: '1d ago' }
          ].map((news, index) => (
            <div key={index} className="cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
              <div className="text-sm font-medium text-gray-900 leading-tight">{news.title}</div>
              <div className="text-xs text-gray-500 mt-1">{news.time}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RightSidebar;