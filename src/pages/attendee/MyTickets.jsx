import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Ticket, Calendar, MapPin, Clock, Download, Eye, ChevronLeft, Search, Filter } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { formatDate, formatTime, formatCurrency } from '../../utils/helpers';

// Mock data
const mockTickets = [
  {
    id: 1,
    eventTitle: 'Soulful Jazz Night: Live Saxophone Performance',
    date: '2026-02-15T19:00:00',
    location: 'Carnivore Restaurant, Nairobi',
    address: 'Langata Road, Nairobi',
    ticketType: 'Regular',
    quantity: 2,
    totalPrice: 5000,
    image: '/images/events/event-1.jpg',
    status: 'upcoming',
    ticketNumber: 'EVH-2026-001',
    seatNumber: 'Table 5',
  },
  {
    id: 2,
    eventTitle: 'Tech Summit 2026: Future of AI in Africa',
    date: '2026-02-20T09:00:00',
    location: 'Sarit Centre, Nairobi',
    address: 'Westlands, Nairobi',
    ticketType: 'VIP',
    quantity: 1,
    totalPrice: 8000,
    image: '/images/events/event-2.jpg',
    status: 'upcoming',
    ticketNumber: 'EVH-2026-002',
    seatNumber: 'Front Row',
  },
  {
    id: 3,
    eventTitle: 'Nairobi Food Festival: Taste of East Africa',
    date: '2025-12-10T12:00:00',
    location: 'Uhuru Gardens, Nairobi',
    address: 'Uhuru Highway, Nairobi',
    ticketType: 'Regular',
    quantity: 3,
    totalPrice: 4500,
    image: '/images/events/event-3.jpg',
    status: 'past',
    ticketNumber: 'EVH-2025-089',
    seatNumber: 'General Admission',
  },
  {
    id: 4,
    eventTitle: 'Business Networking Mixer',
    date: '2025-11-15T18:00:00',
    location: 'Villa Rosa Kempinski, Nairobi',
    address: 'Westlands, Nairobi',
    ticketType: 'Early Bird',
    quantity: 1,
    totalPrice: 2500,
    image: '/images/events/event-7.jpg',
    status: 'past',
    ticketNumber: 'EVH-2025-045',
    seatNumber: 'VIP Section',
  },
];

const sidebarItems = [
  { to: '/attendee', icon: Ticket, label: 'Overview', active: false },
  { to: '/attendee/tickets', icon: Ticket, label: 'My Tickets', active: true },
  { to: '/attendee/saved', icon: Ticket, label: 'Saved Events', active: false },
];

const MyTickets = () => {
  const { user } = useSelector((state) => state.auth);
  const [activeTab, setActiveTab] = useState('upcoming');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTickets = mockTickets.filter(
    (ticket) =>
      ticket.status === activeTab &&
      (ticket.eventTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.location.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-[#F8F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Link */}
        <Link
          to="/attendee"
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
                <h1 className="text-2xl font-bold text-[#1E0A3C] mb-4">My Tickets</h1>

                {/* Tabs and Search */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => setActiveTab('upcoming')}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        activeTab === 'upcoming'
                          ? 'bg-[#F05537] text-white'
                          : 'bg-[#F8F7FA] text-[#6F7287] hover:bg-[#E6E5E8]'
                      }`}
                    >
                      Upcoming
                    </button>
                    <button
                      onClick={() => setActiveTab('past')}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        activeTab === 'past'
                          ? 'bg-[#F05537] text-white'
                          : 'bg-[#F8F7FA] text-[#6F7287] hover:bg-[#E6E5E8]'
                      }`}
                    >
                      Past Events
                    </button>
                  </div>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A9A8B3]" />
                    <input
                      type="text"
                      placeholder="Search tickets..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-[#D2D2D6] rounded-lg focus:ring-2 focus:ring-[#F05537] outline-none w-full sm:w-64"
                    />
                  </div>
                </div>
              </div>

              {/* Tickets List */}
              <div className="p-6">
                {filteredTickets.length > 0 ? (
                  <div className="space-y-6">
                    {filteredTickets.map((ticket) => (
                      <div
                        key={ticket.id}
                        className={`border rounded-xl overflow-hidden ${
                          ticket.status === 'upcoming'
                            ? 'border-[#E6E5E8]'
                            : 'border-[#E6E5E8] opacity-70'
                        }`}
                      >
                        <div className="flex flex-col md:flex-row">
                          {/* Event Image */}
                          <div className="md:w-48 h-48 md:h-auto flex-shrink-0">
                            <img
                              src={ticket.image}
                              alt={ticket.eventTitle}
                              className="w-full h-full object-cover"
                            />
                          </div>

                          {/* Ticket Details */}
                          <div className="flex-1 p-6">
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                              <div>
                                <h3 className="text-lg font-semibold text-[#1E0A3C] mb-2">
                                  {ticket.eventTitle}
                                </h3>
                                <div className="space-y-2 text-sm text-[#6F7287]">
                                  <p className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4" />
                                    {formatDate(ticket.date)}
                                  </p>
                                  <p className="flex items-center gap-2">
                                    <Clock className="w-4 h-4" />
                                    {formatTime(ticket.date)}
                                  </p>
                                  <p className="flex items-center gap-2">
                                    <MapPin className="w-4 h-4" />
                                    {ticket.location}
                                  </p>
                                </div>
                              </div>

                              <div className="text-right">
                                <p className="text-sm text-[#6F7287]">Ticket #{ticket.ticketNumber}</p>
                                <p className="font-semibold text-[#F05537] mt-1">
                                  {formatCurrency(ticket.totalPrice)}
                                </p>
                              </div>
                            </div>

                            <div className="mt-4 pt-4 border-t border-[#E6E5E8] flex flex-wrap items-center justify-between gap-4">
                              <div className="flex gap-4 text-sm">
                                <span className="text-[#6F7287]">
                                  <span className="font-medium text-[#39364F]">{ticket.quantity}</span> x {ticket.ticketType}
                                </span>
                                <span className="text-[#6F7287]">
                                  Seat: <span className="font-medium text-[#39364F]">{ticket.seatNumber}</span>
                                </span>
                              </div>

                              <div className="flex gap-3">
                                {ticket.status === 'upcoming' && (
                                  <>
                                    <Button variant="outline" size="sm">
                                      <Eye className="w-4 h-4 mr-2" />
                                      View
                                    </Button>
                                    <Button variant="outline" size="sm">
                                      <Download className="w-4 h-4 mr-2" />
                                      Download
                                    </Button>
                                  </>
                                )}
                                {ticket.status === 'past' && (
                                  <Button variant="outline" size="sm">
                                    Leave Review
                                  </Button>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-[#F8F7FA] rounded-full flex items-center justify-center mx-auto mb-4">
                      <Ticket className="w-8 h-8 text-[#A9A8B3]" />
                    </div>
                    <h3 className="text-lg font-semibold text-[#1E0A3C] mb-2">
                      No {activeTab} tickets
                    </h3>
                    <p className="text-[#6F7287] mb-4">
                      {activeTab === 'upcoming'
                        ? "You don't have any upcoming events. Time to explore!"
                        : "You haven't attended any events yet."}
                    </p>
                    {activeTab === 'upcoming' && (
                      <Link to="/events">
                        <Button className="bg-[#F05537] hover:bg-[#D94E32]">
                          Browse Events
                        </Button>
                      </Link>
                    )}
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

export default MyTickets;
