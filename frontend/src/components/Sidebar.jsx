import React from 'react';
import { TrendingUp, Users, Calendar, Award, ExternalLink } from 'lucide-react';

const Sidebar = ({ user, applications, offers }) => {
  const completionRate = applications.length > 0 ? 
    Math.round((applications.filter(app => app.status === 'accepted').length / applications.length) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Profile Summary Card */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="h-16 bg-gradient-to-r from-blue-600 to-purple-600"></div>
        <div className="px-4 pb-4 -mt-8">
          <div className="w-16 h-16 rounded-full bg-white p-1 mb-3">
            {user?.photo ? (
              <img src={user.photo} alt={user.name} className="w-full h-full rounded-full object-cover" />
            ) : (
              <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center">
                <span className="text-gray-600 font-semibold text-lg">{user?.name?.[0] || 'U'}</span>
              </div>
            )}
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">{user?.name || 'User'}</h3>
          <p className="text-sm text-gray-600 mb-3">Aspiring Software Developer</p>
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Profile views</span>
              <span className="font-semibold text-blue-600">127</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Applications</span>
              <span className="font-semibold text-green-600">{applications.length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
          <TrendingUp className="w-5 h-5 mr-2 text-blue-600" />
          Your Progress
        </h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Success Rate</span>
              <span className="text-sm font-semibold">{completionRate}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${completionRate}%` }}
              ></div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{offers.length}</div>
              <div className="text-xs text-gray-600">Offers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{applications.length}</div>
              <div className="text-xs text-gray-600">Applied</div>
            </div>
          </div>
        </div>
      </div>

      {/* Trending Internships */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
          <TrendingUp className="w-5 h-5 mr-2 text-orange-600" />
          Trending Now
        </h3>
        <div className="space-y-3">
          {[
            { title: 'AI/ML Internships', growth: '+25%', color: 'text-green-600' },
            { title: 'Remote Opportunities', growth: '+18%', color: 'text-green-600' },
            { title: 'Fintech Roles', growth: '+12%', color: 'text-green-600' },
            { title: 'Startup Internships', growth: '+8%', color: 'text-green-600' }
          ].map((trend, index) => (
            <div key={index} className="flex items-center justify-between">
              <span className="text-sm text-gray-700">{trend.title}</span>
              <span className={`text-sm font-semibold ${trend.color}`}>{trend.growth}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Connections */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
          <Users className="w-5 h-5 mr-2 text-indigo-600" />
          People You May Know
        </h3>
        <div className="space-y-3">
          {[
            { name: 'Alex Johnson', title: 'HR Manager at TechCorp', mutual: 5 },
            { name: 'Maria Garcia', title: 'Senior Developer', mutual: 3 },
            { name: 'David Kim', title: 'Product Manager', mutual: 8 }
          ].map((person, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-600 font-semibold text-sm">{person.name[0]}</span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">{person.name}</div>
                  <div className="text-xs text-gray-600">{person.title}</div>
                  <div className="text-xs text-gray-500">{person.mutual} mutual connections</div>
                </div>
              </div>
              <button className="text-blue-600 hover:bg-blue-50 px-3 py-1 rounded-lg text-sm font-semibold transition-colors">
                Connect
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;