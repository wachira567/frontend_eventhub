import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Calendar, TrendingUp, Users, Ticket, PlusCircle, ChevronRight, Eye, DollarSign } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { formatDate, formatCurrency } from '../../utils/helpers';

// Mock data
const stats = {
  totalEvents: 8,
  totalTicketsSold: 1250,
  totalRevenue: 2850000,
  upcomingEvents: 3,
};

const recentEvents = [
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
  },
];

const recentActivity = [
  { action: 'New ticket purchase', event: 'Business Networking Mixer', time: '2 minutes ago', amount: 'KES 3,000' },
  { action: 'Event created', event: 'Tech Workshop: React Advanced Patterns', time: '1 hour ago', amount: null },
  { action: 'Ticket refunded', event: 'Jazz Night', time: '3 hours ago', amount: 'KES 2,500' },
  { action: 'New ticket purchase', event: 'Business Networking Mixer', time: '5 hours ago', amount: 'KES 6,000' },
];

const sidebarItems = [
  { to: '/organizer', icon: TrendingUp, label: 'Overview', active: true },
  { to: '/organizer/my-events', icon: Calendar, label: 'My Events', active: false },
  { to: '/organizer/create-event', icon: PlusCircle, label: 'Create Event', active: false },
];

const OrganizerDashboard = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="min-h-screen bg-[#F8F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
                    <span className="inline-block mt-1 px-2 py-0.5 bg-purple-100 text-purple-700 rounded text-xs capitalize">
                      Organizer
                    </span>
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
          <div className="flex-1 space-y-6">
            {/* Welcome Banner */}
            <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-xl p-6 text-white">
              <h1 className="text-2xl font-bold mb-2">
                Welcome back, {user?.name?.split(' ')[0] || 'Organizer'}!
              </h1>
              <p className="text-white/70 mb-4">
                Manage your events, track sales, and grow your audience.
              </p>
              <Link to="/organizer/create-event">
                <Button className="bg-white text-purple-700 hover:bg-white/90">
                  <PlusCircle className="w-4 h-4 mr-2" />
                  Create New Event
                </Button>
              </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-[#F05537]/10 rounded-lg flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-[#F05537]" />
                  </div>
                  <p className="text-sm text-[#6F7287]">Total Events</p>
                </div>
                <p className="text-2xl font-bold text-[#1E0A3C]">{stats.totalEvents}</p>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Ticket className="w-5 h-5 text-blue-600" />
                  </div>
                  <p className="text-sm text-[#6F7287]">Tickets Sold</p>
                </div>
                <p className="text-2xl font-bold text-[#1E0A3C]">{stats.totalTicketsSold}</p>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-green-600" />
                  </div>
                  <p className="text-sm text-[#6F7287]">Revenue</p>
                </div>
                <p className="text-2xl font-bold text-[#1E0A3C]">{formatCurrency(stats.totalRevenue)}</p>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Eye className="w-5 h-5 text-purple-600" />
                  </div>
                  <p className="text-sm text-[#6F7287]">Upcoming</p>
                </div>
                <p className="text-2xl font-bold text-[#1E0A3C]">{stats.upcomingEvents}</p>
              </div>
            </div>

            {/* Recent Events */}
            <div className="bg-white rounded-xl shadow-sm">
              <div className="p-6 border-b border-[#E6E5E8] flex items-center justify-between">
                <h2 className="text-lg font-semibold text-[#1E0A3C]">Recent Events</h2>
                <Link
                  to="/organizer/my-events"
                  className="text-[#F05537] hover:text-[#D94E32] text-sm font-medium flex items-center gap-1"
                >
                  View All <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {recentEvents.map((event) => (
                    <div
                      key={event.id}
                      className="flex gap-4 p-4 bg-[#F8F7FA] rounded-lg"
                    >
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-20 h-20 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-[#1E0A3C] mb-1">
                              {event.title}
                            </h3>
                            <p className="text-sm text-[#6F7287]">
                              {formatDate(event.date)} • {event.location}
                            </p>
                          </div>
                          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                            Active
                          </span>
                        </div>
                        <div className="flex items-center gap-6 mt-3">
                          <div className="flex items-center gap-2 text-sm">
                            <Ticket className="w-4 h-4 text-[#6F7287]" />
                            <span className="text-[#39364F] font-medium">{event.ticketsSold}</span>
                            <span className="text-[#6F7287]">/ {event.totalTickets} sold</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <DollarSign className="w-4 h-4 text-[#6F7287]" />
                            <span className="text-[#F05537] font-medium">{formatCurrency(event.revenue)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-sm">
              <div className="p-6 border-b border-[#E6E5E8]">
                <h2 className="text-lg font-semibold text-[#1E0A3C]">Recent Activity</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {recentActivity.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between py-3 border-b border-[#E6E5E8] last:border-0"
                    >
                      <div>
                        <p className="font-medium text-[#39364F]">{item.action}</p>
                        <p className="text-sm text-[#6F7287]">{item.event} • {item.time}</p>
                      </div>
                      {item.amount && (
                        <span className="font-semibold text-[#F05537]">{item.amount}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganizerDashboard;
