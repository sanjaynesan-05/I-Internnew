import React, { useState, useEffect } from 'react';
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, Building2, MapPin, Clock, Users, TrendingUp } from 'lucide-react';

const Feed = ({ user, applications, recommendations }) => {
  const [posts, setPosts] = useState([]);
  const [likedPosts, setLikedPosts] = useState(new Set());

  useEffect(() => {
    // Generate feed posts from internship data and user activity
    const feedPosts = [
      {
        id: 1,
        type: 'internship_post',
        author: {
          name: 'TechCorp Solutions',
          title: 'Leading Technology Company',
          avatar: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
          verified: true
        },
        content: 'We\'re excited to announce new internship opportunities for 2025! Join our team and work on cutting-edge projects with industry experts.',
        image: 'https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=600&h=300&fit=crop',
        timestamp: '2h',
        likes: 42,
        comments: 8,
        shares: 5,
        internshipId: recommendations[0]?.id
      },
      {
        id: 2,
        type: 'achievement',
        author: {
          name: 'Sarah Chen',
          title: 'Software Engineering Intern at Google',
          avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
        },
        content: 'Just completed my first month as a Software Engineering Intern! Grateful for the amazing mentorship and learning opportunities. #InternLife #TechCareers',
        timestamp: '4h',
        likes: 127,
        comments: 23,
        shares: 12
      },
      {
        id: 3,
        type: 'industry_news',
        author: {
          name: 'InternHub',
          title: 'Career Development Platform',
          avatar: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
          verified: true
        },
        content: 'The demand for tech interns has increased by 35% this quarter. Companies are actively seeking fresh talent in AI, cybersecurity, and full-stack development.',
        timestamp: '6h',
        likes: 89,
        comments: 15,
        shares: 28
      },
      {
        id: 4,
        type: 'application_update',
        author: {
          name: user?.name || 'You',
          title: 'Aspiring Software Developer',
          avatar: user?.photo || null
        },
        content: `Applied to ${applications.length} internships this week! Excited about the opportunities ahead. #JobSearch #Internships`,
        timestamp: '1d',
        likes: 15,
        comments: 3,
        shares: 1
      }
    ];
    setPosts(feedPosts);
  }, [recommendations, applications, user]);

  const handleLike = (postId) => {
    setLikedPosts(prev => {
      const newLiked = new Set(prev);
      if (newLiked.has(postId)) {
        newLiked.delete(postId);
      } else {
        newLiked.add(postId);
      }
      return newLiked;
    });
  };

  const handleApplyClick = (internshipId) => {
    if (internshipId) {
      window.location.href = `/internship-description/${internshipId}`;
    }
  };

  return (
    <div className="feed-container">
      {/* Create Post Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6 p-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
            {user?.photo ? (
              <img src={user.photo} alt={user.name} className="w-12 h-12 rounded-full object-cover" />
            ) : (
              <span className="text-gray-600 font-semibold">{user?.name?.[0] || 'U'}</span>
            )}
          </div>
          <button className="flex-1 text-left px-4 py-3 bg-gray-50 rounded-full text-gray-500 hover:bg-gray-100 transition-colors">
            Share your internship journey...
          </button>
        </div>
      </div>

      {/* Feed Posts */}
      <div className="space-y-6">
        {posts.map(post => (
          <article key={post.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            {/* Post Header */}
            <div className="p-4 flex items-start justify-between">
              <div className="flex items-start space-x-3">
                <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                  {post.author.avatar ? (
                    <img src={post.author.avatar} alt={post.author.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-gray-600 font-semibold">{post.author.name[0]}</span>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-semibold text-gray-900">{post.author.name}</h3>
                    {post.author.verified && (
                      <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">✓</span>
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{post.author.title}</p>
                  <p className="text-xs text-gray-500">{post.timestamp}</p>
                </div>
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <MoreHorizontal className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Post Content */}
            <div className="px-4 pb-3">
              <p className="text-gray-800 leading-relaxed">{post.content}</p>
            </div>

            {/* Post Image */}
            {post.image && (
              <div className="relative">
                <img src={post.image} alt="Post content" className="w-full h-64 object-cover" />
                {post.type === 'internship_post' && post.internshipId && (
                  <div className="absolute bottom-4 right-4">
                    <button 
                      onClick={() => handleApplyClick(post.internshipId)}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                    >
                      Apply Now
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Engagement Stats */}
            <div className="px-4 py-2 border-t border-gray-100">
              <div className="flex items-center justify-between text-sm text-gray-600">
                <div className="flex items-center space-x-4">
                  <span>{post.likes + (likedPosts.has(post.id) ? 1 : 0)} likes</span>
                  <span>{post.comments} comments</span>
                </div>
                <span>{post.shares} shares</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="px-4 py-3 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <button 
                  onClick={() => handleLike(post.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    likedPosts.has(post.id) 
                      ? 'text-red-600 bg-red-50 hover:bg-red-100' 
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${likedPosts.has(post.id) ? 'fill-current' : ''}`} />
                  <span>Like</span>
                </button>
                <button className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
                  <MessageCircle className="w-5 h-5" />
                  <span>Comment</span>
                </button>
                <button className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
                  <Share2 className="w-5 h-5" />
                  <span>Share</span>
                </button>
                <button className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
                  <Bookmark className="w-5 h-5" />
                  <span>Save</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Feed;
