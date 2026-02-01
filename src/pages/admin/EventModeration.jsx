import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, CheckCircle, XCircle, Eye, ChevronLeft, Calendar, User, MapPin, AlertTriangle, Filter } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { formatDate, formatCurrency } from '../../utils/helpers';

// Mock events data
const mockEvents = [
  {
    id: 1,
    title: 'Tech Summit 2026: Future of AI in Africa',
    description: 'Join industry leaders for a day of insights on AI and technology in Africa.',
    organizer: 'Tech Africa',
    organizerEmail: 'info@techafrica.co.ke',
    date: '2026-02-20T09:00:00',
    location: 'Sarit Centre, Nairobi',
    category: 'Business',
    status: 'pending',
    ticketTypes: [
      { name: 'Regular', price: 5000, quantity: 200 },
      { name: 'VIP', price: 10000, quantity: 50 },
    ],
    image: '/images/events/event-2.jpg',
    submittedAt: '2026-01-15',
  },
  {
    id: 2,
    title: 'Food Festival Nairobi: Taste of Africa',
    description: 'Experience the best of African cuisine from top chefs.',
    organizer: 'Foodies Kenya',
    organizerEmail: 'events@foodies.co.ke',
    date: '2026-02-25T12:00:00',
    location: 'Uhuru Gardens, Nairobi',
    category: 'Food & Drink',
    status: 'approved',
    ticketTypes: [
      { name: 'General', price: 1500, quantity: 500 },
    ],
    image: '/images/events/event-3.jpg',
    submittedAt: '2026-01-10',
  },
  {
    id: 3,
    title: 'Marathon 2026: Run for Charity',
    description: 'Annual charity marathon supporting education initiatives.',
    organizer: 'Athletics Kenya',
    organizerEmail: 'marathon@athletics.co.ke',
    date: '2026-03-08T06:00:00',
    location: 'Nyayo Stadium, Nairobi',
    category: 'Sports',
    status: 'pending',
    ticketTypes: [
      { name: '5K', price: 2000, quantity: 1000 },
      { name: '10K', price: 3000, quantity: 500 },
      { name: 'Full Marathon', price: 5000, quantity: 200 },
    ],
    image: '/images/events/event-6.jpg',
    submittedAt: '2026-01-14',
  },
  {
    id: 4,
    title: 'Jazz Night: Live Performance',
    description: 'An evening of soulful jazz music.',
    organizer: 'Jazz Kenya',
    organizerEmail: 'info@jazzkenya.co.ke',
    date: '2025-12-15T19:00:00',
    location: 'Carnivore Restaurant, Nairobi',
    category: 'Music',
    status: 'rejected',
    ticketTypes: [
      { name: 'Regular', price: 2500, quantity: 200 },
    ],
    image: '/images/events/event-1.jpg',
    submittedAt: '2025-11-01',
  },
];

const EventModeration = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedEvent, setSelectedEvent] = useState(null);

  const filteredEvents = mockEvents.filter((event) => {
    const matchesSearch = 
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.organizer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || event.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleApprove = (eventId) => {
    alert(`Event ${eventId} approved`);
  };

  const handleReject = (eventId) => {
    alert(`Event ${eventId} rejected`);
  };

  const getStatusBadge = (status) => {
    const badges = {
      approved: 'bg-green-100 text-green-700',
      pending: 'bg-orange-100 text-orange-700',
      rejected: 'bg-red-100 text-red-700',
    };
    return badges[status] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="min-h-screen bg-[#F8F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Link */}
        <Link
          to="/admin"
          className="inline-flex items-center gap-2 text-[#6F7287] hover:text-[#F05537] mb-6"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to Dashboard
        </Link>

        <div className="bg-white rounded-xl shadow-sm">
          {/* Header */}
          <div className="p-6 border-b border-[#E6E5E8]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h1 className="text-2xl font-bold text-[#1E0A3C]">Event Moderation</h1>
              <div className="flex items-center gap-2 text-orange-600 bg-orange-50 px-4 py-2 rounded-lg">
                <AlertTriangle className="w-5 h-5" />
                <span className="font-medium">{mockEvents.filter(e => e.status === 'pending').length} pending approval</span>
              </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 mt-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A9A8B3]" />
                <input
                  type="text"
                  placeholder="Search events..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-[#D2D2D6] rounded-lg focus:ring-2 focus:ring-[#F05537] outline-none"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-[#D2D2D6] rounded-lg focus:ring-2 focus:ring-[#F05537] outline-none"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>

          {/* Events List */}
          <div className="p-6">
            <div className="space-y-6">
              {filteredEvents.map((event) => (
                <div key={event.id} className="border border-[#E6E5E8] rounded-xl overflow-hidden">
                  <div className="flex flex-col lg:flex-row">
                    {/* Image */}
                    <div className="lg:w-64 h-48 lg:h-auto flex-shrink-0">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-6">
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold text-[#1E0A3C]">{event.title}</h3>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusBadge(event.status)}`}>
                              {event.status}
                            </span>
                          </div>
                          <p className="text-sm text-[#6F7287] line-clamp-2">{event.description}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-[#6F7287]">Organizer</p>
                          <p className="text-sm font-medium text-[#39364F]">{event.organizer}</p>
                        </div>
                        <div>
                          <p className="text-xs text-[#6F7287]">Date</p>
                          <p className="text-sm font-medium text-[#39364F]">{formatDate(event.date)}</p>
                        </div>
                        <div>
                          <p className="text-xs text-[#6F7287]">Location</p>
                          <p className="text-sm font-medium text-[#39364F]">{event.location}</p>
                        </div>
                        <div>
                          <p className="text-xs text-[#6F7287]">Submitted</p>
                          <p className="text-sm font-medium text-[#39364F]">{event.submittedAt}</p>
                        </div>
                      </div>

                      {/* Ticket Types */}
                      <div className="bg-[#F8F7FA] rounded-lg p-4 mb-4">
                        <p className="text-sm font-medium text-[#39364F] mb-2">Ticket Types</p>
                        <div className="flex flex-wrap gap-2">
                          {event.ticketTypes.map((ticket, idx) => (
                            <span key={idx} className="px-3 py-1 bg-white rounded-full text-sm text-[#6F7287]">
                              {ticket.name}: {formatCurrency(ticket.price)} ({ticket.quantity} qty)
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      {event.status === 'pending' && (
                        <div className="flex gap-3">
                          <Button
                            onClick={() => handleApprove(event.id)}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Approve
                          </Button>
                          <Button
                            onClick={() => handleReject(event.id)}
                            variant="outline"
                            className="border-red-500 text-red-500 hover:bg-red-50"
                          >
                            <XCircle className="w-4 h-4 mr-2" />
                            Reject
                          </Button>
                          <Link to={`/events/${event.id}`}>
                            <Button variant="outline">
                              <Eye className="w-4 h-4 mr-2" />
                              Preview
                            </Button>
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredEvents.length === 0 && (
              <div className="text-center py-12">
                <Calendar className="w-12 h-12 text-[#A9A8B3] mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-[#1E0A3C] mb-2">No events found</h3>
                <p className="text-[#6F7287]">Try adjusting your search or filters.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventModeration;
