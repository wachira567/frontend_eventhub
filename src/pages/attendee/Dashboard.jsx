import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Ticket, Heart, User, Settings, ChevronRight, Calendar, MapPin } from 'lucide-react';
import { formatDate, formatCurrency } from '../../utils/helpers';

// Mock data
const recentTickets = [
  {
    id: 1,
    eventTitle: 'Soulful Jazz Night: Live Saxophone Performance',
    date: '2026-02-15T19:00:00',
    location: 'Carnivore Restaurant, Nairobi',
    ticketType: 'Regular',
    quantity: 2,
    totalPrice: 5000,
    image: '/images/events/event-1.jpg',
    status: 'upcoming',
  },
];

const savedEvents = [
  {
    id: 3,
    title: 'Nairobi Food Festival: Taste of East Africa',
    date: '2026-02-25T12:00:00',
    location: 'Uhuru Gardens, Nairobi',
    price: 1500,
    image: '/images/events/event-3.jpg',
  },
];

const sidebarItems = [
  { to: '/attendee', icon: User, label: 'Overview', active: true },
  { to: '/attendee/tickets', icon: Ticket, label: 'My Tickets', active: false },
  { to: '/attendee/saved', icon: Heart, label: 'Saved Events', active: false },
  { to: '/attendee/settings', icon: Settings, label: 'Settings', active: false },
];

const AttendeeDashboard = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="min-h-screen bg-[#F8F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm sticky top-24">
              {/* User Profile Summary */}
              <div className="p-6 border-b border-[#E6E5E8]">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-[#F05537] rounded-full flex items-center justify-center text-white text-xl font-bold">
                    {user?.name?.charAt(0) || 'U'}
                  </div>
                  <div>
                    <p className="font-semibold text-[#1E0A3C]">{user?.name || 'User'}</p>
                    <p className="text-sm text-[#6F7287]">{user?.email}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 bg-[#F05537]/10 text-[#F05537] rounded text-xs capitalize">
                      {user?.role || 'Attendee'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Navigation */}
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
            <div className="bg-gradient-to-r from-[#1E0A3C] to-[#39364F] rounded-xl p-6 text-white">
              <h1 className="text-2xl font-bold mb-2">
                Welcome back, {user?.name?.split(' ')[0] || 'User'}!
              </h1>
              <p className="text-white/70">
                Discover amazing events and manage your tickets all in one place.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <p className="text-sm text-[#6F7287]">Upcoming Events</p>
                <p className="text-2xl font-bold text-[#1E0A3C]">3</p>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <p className="text-sm text-[#6F7287]">Past Events</p>
                <p className="text-2xl font-bold text-[#1E0A3C]">12</p>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <p className="text-sm text-[#6F7287]">Saved Events</p>
                <p className="text-2xl font-bold text-[#F05537]">5</p>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <p className="text-sm text-[#6F7287]">Total Spent</p>
                <p className="text-2xl font-bold text-[#1E0A3C]">KES 45K</p>
              </div>
            </div>

            {/* Recent Tickets */}
            <div className="bg-white rounded-xl shadow-sm">
              <div className="p-6 border-b border-[#E6E5E8] flex items-center justify-between">
                <h2 className="text-lg font-semibold text-[#1E0A3C]">Upcoming Tickets</h2>
                <Link
                  to="/attendee/tickets"
                  className="text-[#F05537] hover:text-[#D94E32] text-sm font-medium flex items-center gap-1"
                >
                  View All <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="p-6">
                {recentTickets.length > 0 ? (
                  <div className="space-y-4">
                    {recentTickets.map((ticket) => (
                      <div
                        key={ticket.id}
                        className="flex gap-4 p-4 bg-[#F8F7FA] rounded-lg"
                      >
                        <img
                          src={ticket.image}
                          alt={ticket.eventTitle}
                          className="w-20 h-20 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-[#1E0A3C] mb-1">
                            {ticket.eventTitle}
                          </h3>
                          <div className="flex items-center gap-4 text-sm text-[#6F7287]">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {formatDate(ticket.date)}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {ticket.location}
                            </span>
                          </div>
                          <p className="text-sm text-[#6F7287] mt-1">
                            {ticket.quantity} x {ticket.ticketType} • {formatCurrency(ticket.totalPrice)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-[#6F7287]">No upcoming tickets</p>
                    <Link
                      to="/events"
                      className="text-[#F05537] hover:text-[#D94E32] font-medium mt-2 inline-block"
                    >
                      Browse Events
                    </Link>
                  </div>
                )}
              </div>
            </div>

            {/* Saved Events */}
            <div className="bg-white rounded-xl shadow-sm">
              <div className="p-6 border-b border-[#E6E5E8] flex items-center justify-between">
                <h2 className="text-lg font-semibold text-[#1E0A3C]">Saved Events</h2>
                <Link
                  to="/attendee/saved"
                  className="text-[#F05537] hover:text-[#D94E32] text-sm font-medium flex items-center gap-1"
                >
                  View All <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {savedEvents.map((event) => (
                    <div
                      key={event.id}
                      className="flex gap-4 p-4 border border-[#E6E5E8] rounded-lg hover:border-[#F05537] transition-colors"
                    >
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-24 h-24 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-[#1E0A3C] mb-1 line-clamp-1">
                          {event.title}
                        </h3>
                        <div className="text-sm text-[#6F7287] space-y-1">
                          <p className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {formatDate(event.date)}
                          </p>
                          <p className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {event.location}
                          </p>
                        </div>
                        <p className="font-semibold text-[#F05537] mt-2">
                          {formatCurrency(event.price)}
                        </p>
                      </div>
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

export default AttendeeDashboard;
