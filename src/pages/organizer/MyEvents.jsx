import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Calendar, TrendingUp, PlusCircle, Search, Filter, Edit, BarChart3, Users, Eye, ChevronLeft, MoreVertical } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { formatDate, formatCurrency } from '../../utils/helpers';

// Mock data
const mockEvents = [
  {
    id: 1,
    title: 'Business Networking Mixer',
    date: '2026-02-22T18:00:00',
    location: 'Villa Rosa Kempinski, Nairobi',
    ticketsSold: 85,
    totalTickets: 100,
    revenue: 255000,
    status: 'active',
    image: '/images/events/event-7.jpg',
    views: 1250,
  },
  {
    id: 2,
    title: 'Tech Workshop: React Advanced Patterns',
    date: '2026-03-01T09:00:00',
    location: 'iHub Nairobi',
    ticketsSold: 45,
    totalTickets: 50,
    revenue: 225000,
    status: 'active',
    image: '/images/events/event-10.jpg',
    views: 890,
  },
  {
    id: 3,
    title: 'Jazz Night: Live Performance',
    date: '2025-12-15T19:00:00',
    location: 'Carnivore Restaurant, Nairobi',
    ticketsSold: 180,
    totalTickets: 200,
    revenue: 450000,
    status: 'completed',
    image: '/images/events/event-1.jpg',
    views: 2100,
  },
  {
    id: 4,
    title: 'Food Festival: Taste of Kenya',
    date: '2026-04-10T12:00:00',
    location: 'Uhuru Gardens, Nairobi',
    ticketsSold: 0,
    totalTickets: 500,
    revenue: 0,
    status: 'draft',
    image: '/images/events/event-3.jpg',
    views: 0,
  },
];

const sidebarItems = [
  { to: '/organizer', icon: TrendingUp, label: 'Overview', active: false },
  { to: '/organizer/my-events', icon: Calendar, label: 'My Events', active: true },
  { to: '/organizer/create-event', icon: PlusCircle, label: 'Create Event', active: false },
];

const MyEvents = () => {
  const { user } = useSelector((state) => state.auth);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredEvents = mockEvents.filter((event) => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || event.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status) => {
    const badges = {
      active: 'bg-green-100 text-green-700',
      completed: 'bg-gray-100 text-gray-700',
      draft: 'bg-yellow-100 text-yellow-700',
      cancelled: 'bg-red-100 text-red-700',
    };
    return badges[status] || badges.draft;
  };

  return (
    <div className="min-h-screen bg-[#F8F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Link */}
        <Link
          to="/organizer"
          className="inline-flex items-center gap-2 text-[#6F7287] hover:text-[#F05537] mb-6"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to Dashboard
        </Link>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm sticky top-24">
              <div className="p-6 border-b border-[#E6E5E8]">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-[#F05537] rounded-full flex items-center justify-center text-white text-xl font-bold">
                    {user?.name?.charAt(0) || 'U'}
                  </div>
                  <div>
                    <p className="font-semibold text-[#1E0A3C]">{user?.name || 'User'}</p>
                    <p className="text-sm text-[#6F7287]">{user?.email}</p>
                  </div>
                </div>
              </div>
              <nav className="p-4 space-y-1">
                {sidebarItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      item.active
                        ? 'bg-[#F05537]/10 text-[#F05537]'
                        : 'text-[#6F7287] hover:bg-[#F8F7FA]'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="bg-white rounded-xl shadow-sm">
              {/* Header */}
              <div className="p-6 border-b border-[#E6E5E8]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h1 className="text-2xl font-bold text-[#1E0A3C]">My Events</h1>
                  <Link to="/organizer/create-event">
                    <Button className="bg-[#F05537] hover:bg-[#D94E32]">
                      <PlusCircle className="w-4 h-4 mr-2" />
                      Create Event
                    </Button>
                  </Link>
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
                    <option value="active">Active</option>
                    <option value="draft">Draft</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </div>

              {/* Events List */}
              <div className="p-6">
                {filteredEvents.length > 0 ? (
                  <div className="space-y-6">
                    {filteredEvents.map((event) => (
                      <div
                        key={event.id}
                        className="border border-[#E6E5E8] rounded-xl overflow-hidden hover:shadow-md transition-shadow"
                      >
                        <div className="flex flex-col md:flex-row">
                          {/* Image */}
                          <div className="md:w-48 h-48 md:h-auto flex-shrink-0">
                            <img
                              src={event.image}
                              alt={event.title}
                              className="w-full h-full object-cover"
                            />
                          </div>

                          {/* Content */}
                          <div className="flex-1 p-6">
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <div className="flex items-center gap-3 mb-2">
                                  <h3 className="text-lg font-semibold text-[#1E0A3C]">
                                    {event.title}
                                  </h3>
                                  <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusBadge(event.status)}`}>
                                    {event.status}
                                  </span>
                                </div>
                                <p className="text-sm text-[#6F7287] mb-4">
                                  {formatDate(event.date)} • {event.location}
                                </p>
                              </div>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-3 gap-4 mb-4">
                              <div className="bg-[#F8F7FA] rounded-lg p-3">
                                <p className="text-xs text-[#6F7287]">Tickets Sold</p>
                                <p className="text-lg font-semibold text-[#1E0A3C]">
                                  {event.ticketsSold}/{event.totalTickets}
                                </p>
                              </div>
                              <div className="bg-[#F8F7FA] rounded-lg p-3">
                                <p className="text-xs text-[#6F7287]">Revenue</p>
                                <p className="text-lg font-semibold text-[#F05537]">
                                  {formatCurrency(event.revenue)}
                                </p>
                              </div>
                              <div className="bg-[#F8F7FA] rounded-lg p-3">
                                <p className="text-xs text-[#6F7287]">Views</p>
                                <p className="text-lg font-semibold text-[#1E0A3C]">
                                  {event.views}
                                </p>
                              </div>
                            </div>

                            {/* Actions */}
                            <div className="flex flex-wrap gap-2">
                              <Link to={`/organizer/edit-event/${event.id}`}>
                                <Button variant="outline" size="sm">
                                  <Edit className="w-4 h-4 mr-2" />
                                  Edit
                                </Button>
                              </Link>
                              <Link to={`/organizer/analytics/${event.id}`}>
                                <Button variant="outline" size="sm">
                                  <BarChart3 className="w-4 h-4 mr-2" />
                                  Analytics
                                </Button>
                              </Link>
                              <Link to={`/organizer/attendees/${event.id}`}>
                                <Button variant="outline" size="sm">
                                  <Users className="w-4 h-4 mr-2" />
                                  Attendees
                                </Button>
                              </Link>
                              <Link to={`/events/${event.id}`}>
                                <Button variant="outline" size="sm">
                                  <Eye className="w-4 h-4 mr-2" />
                                  View
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-[#F8F7FA] rounded-full flex items-center justify-center mx-auto mb-4">
                      <Calendar className="w-8 h-8 text-[#A9A8B3]" />
                    </div>
                    <h3 className="text-lg font-semibold text-[#1E0A3C] mb-2">
                      No events found
                    </h3>
                    <p className="text-[#6F7287] mb-4">
                      Create your first event to start selling tickets.
                    </p>
                    <Link to="/organizer/create-event">
                      <Button className="bg-[#F05537] hover:bg-[#D94E32]">
                        <PlusCircle className="w-4 h-4 mr-2" />
                        Create Event
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyEvents;
