
import React, { useState } from 'react';
import { 
  User, 
  Check, 
  X, 
  Clock,
  MoreVertical,
  Search,
  Filter
} from 'lucide-react';

// Types
interface UserRequest {
  id: string;
  name: string;
  email: string;
  avatar: string;
  mutualFriends: number;
  requestDate: string;
  status: 'pending' | 'accepted' | 'rejected';
}

interface FriendRequestSectionProps {
  initialRequests?: UserRequest[];
  onRequestUpdate?: (requestId: string, status: 'accepted' | 'rejected') => void;
}

// Main Component
const AllUser: React.FC<FriendRequestSectionProps> = ({ 
  initialRequests = [],
  onRequestUpdate 
}) => {
  // State
  const [requests, setRequests] = useState<UserRequest[]>([
    {
      id: '1',
      name: 'Amit Sharma',
      email: 'amit.sharma@example.com',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amit',
      mutualFriends: 12,
      requestDate: '2 days ago',
      status: 'pending'
    },
    {
      id: '2',
      name: 'Priya Patel',
      email: 'priya.patel@example.com',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
      mutualFriends: 8,
      requestDate: '1 day ago',
      status: 'pending'
    },
    {
      id: '3',
      name: 'Rahul Verma',
      email: 'rahul.verma@example.com',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul',
      mutualFriends: 5,
      requestDate: '3 days ago',
      status: 'pending'
    },
    {
      id: '4',
      name: 'Neha Gupta',
      email: 'neha.gupta@example.com',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Neha',
      mutualFriends: 15,
      requestDate: '5 hours ago',
      status: 'pending'
    },
    {
      id: '5',
      name: 'Rajesh Kumar',
      email: 'rajesh.kumar@example.com',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh',
      mutualFriends: 3,
      requestDate: '1 week ago',
      status: 'pending'
    },
    ...initialRequests
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'all' | 'pending' | 'accepted' | 'rejected'>('all');

  // Filter requests
  const filteredRequests = requests.filter(request => {
    const matchesSearch = request.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || request.status === filter;
    return matchesSearch && matchesFilter;
  });

  // Handle accept request
  const handleAccept = (requestId: string) => {
    setRequests(prev => prev.map(req => 
      req.id === requestId ? { ...req, status: 'accepted' } : req
    ));
    onRequestUpdate?.(requestId, 'accepted');
  };

  // Handle reject request
  const handleReject = (requestId: string) => {
    setRequests(prev => prev.map(req => 
      req.id === requestId ? { ...req, status: 'rejected' } : req
    ));
    onRequestUpdate?.(requestId, 'rejected');
  };

  // Handle send new request
  const handleSendRequest = () => {
    const newRequest: UserRequest = {
      id: Date.now().toString(),
      name: 'New User',
      email: 'new.user@example.com',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${Date.now()}`,
      mutualFriends: Math.floor(Math.random() * 20),
      requestDate: 'Just now',
      status: 'pending'
    };
    setRequests(prev => [newRequest, ...prev]);
  };

  // Stats
  const stats = {
    total: requests.length,
    pending: requests.filter(r => r.status === 'pending').length,
    accepted: requests.filter(r => r.status === 'accepted').length,
    rejected: requests.filter(r => r.status === 'rejected').length
  };

  return (
    <div className="min-h-screen mx-auto p-4 md:p-6 overflow-y-auto scrollbar-hide overflow-auto">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white-900 mb-2">Friend Requests</h1>
          <h3 className="text-2xl text-red-600">This is Demo Friend's Request Page</h3>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-4 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Requests</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <User className="text-blue-500" size={24} />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-4 border-l-4 border-yellow-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Pending</p>
                <p className="text-2xl font-bold text-gray-900">{stats.pending}</p>
              </div>
              <Clock className="text-yellow-500" size={24} />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-4 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Accepted</p>
                <p className="text-2xl font-bold text-gray-900">{stats.accepted}</p>
              </div>
              <Check className="text-green-500" size={24} />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-4 border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Rejected</p>
                <p className="text-2xl font-bold text-gray-900">{stats.rejected}</p>
              </div>
              <X className="text-red-500" size={24} />
            </div>
          </div>
        </div>

        {/* Requests List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRequests.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <User size={64} className="mx-auto text-white-400 mb-4" />
              <h3 className="text-xl font-semibold text-white-700 mb-2">No requests found</h3>
              <p className="text-white-500">Try adjusting your search or filter</p>
            </div>
          ) : (
            filteredRequests.map((request) => (
              <div key={request.id} className="bg-grey-300 rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={request.avatar}
                        alt={request.name}
                        className="w-16 h-16 rounded-full border-2 border-blue-500"
                      />
                      <div>
                        <h3 className="font-bold text-lg text-white-900">{request.name}</h3>
                        <p className="text-white-500 text-sm">{request.email}</p>
                      </div>
                    </div>
                    <button className="text-white-400 hover:text-white-600">
                      <MoreVertical size={20} />
                    </button>
                  </div>
                  
                  <div className="mb-6">
                    <div className="flex items-center gap-2 text-white-600 mb-2">
                      <User size={16} />
                      <span className="text-sm">{request.mutualFriends} mutual friends</span>
                    </div>
                    <div className="flex items-center gap-2 text-white-600">
                      <Clock size={16} />
                      <span className="text-sm">Requested {request.requestDate}</span>
                    </div>
                  </div>
                  
                  {/* Status Badge */}
                  <div className="mb-6">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                      request.status === 'pending' 
                        ? 'bg-yellow-100 text-yellow-800'
                        : request.status === 'accepted'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                    </span>
                  </div>
                  
                  {/* Action Buttons */}
                  {request.status === 'pending' && (
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleAccept(request.id)}
                        className="flex-1 bg-green-600 text-white py-2.5 px-4 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                      >
                        <Check size={20} />
                        Accept
                      </button>
                      <button
                        onClick={() => handleReject(request.id)}
                        className="flex-1 bg-red-600 text-white py-2.5 px-4 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
                      >
                        <X size={20} />
                        Reject
                      </button>
                    </div>
                  )}
                  {request.status === 'accepted' && (
                    <div className="text-center">
                      <button
                        onClick={() => handleReject(request.id)}
                        className="w-full border border-gray-300 text-gray-700 py-2.5 px-4 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        Unfriend
                      </button>
                    </div>
                  )}
                  
                  {request.status === 'rejected' && (
                    <div className="text-center">
                      <button
                        onClick={() => handleAccept(request.id)}
                        className="w-full border border-gray-300 text-gray-700 py-2.5 px-4 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        Undo Reject
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AllUser;