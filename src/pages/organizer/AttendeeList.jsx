import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, Search, Download, Mail, Users, Check, X, Filter } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { formatDate, formatCurrency } from '../../utils/helpers';

// Mock attendee data
const mockAttendees = [
  { id: 1, name: 'John Kamau', email: 'john.kamau@email.com', phone: '+254 712 345 678', ticketType: 'Early Bird', quantity: 2, amount: 5000, status: 'confirmed', checkedIn: true, checkInTime: '2026-02-22 18:05' },
  { id: 2, name: 'Sarah Wanjiku', email: 'sarah.w@email.com', phone: '+254 723 456 789', ticketType: 'Regular', quantity: 1, amount: 3000, status: 'confirmed', checkedIn: true, checkInTime: '2026-02-22 18:12' },
  { id: 3, name: 'Michael Ochieng', email: 'm.ochieng@email.com', phone: '+254 734 567 890', ticketType: 'Early Bird', quantity: 3, amount: 7500, status: 'confirmed', checkedIn: false, checkInTime: null },
  { id: 4, name: 'Grace Muthoni', email: 'grace.m@email.com', phone: '+254 745 678 901', ticketType: 'Regular', quantity: 2, amount: 6000, status: 'confirmed', checkedIn: false, checkInTime: null },
  { id: 5, name: 'Peter Njoroge', email: 'peter.n@email.com', phone: '+254 756 789 012', ticketType: 'Early Bird', quantity: 1, amount: 2500, status: 'cancelled', checkedIn: false, checkInTime: null },
  { id: 6, name: 'Esther Akinyi', email: 'esther.a@email.com', phone: '+254 767 890 123', ticketType: 'Regular', quantity: 4, amount: 12000, status: 'confirmed', checkedIn: true, checkInTime: '2026-02-22 18:20' },
  { id: 7, name: 'David Kimani', email: 'd.kimani@email.com', phone: '+254 778 901 234', ticketType: 'Early Bird', quantity: 2, amount: 5000, status: 'confirmed', checkedIn: false, checkInTime: null },
  { id: 8, name: 'Lucy Wangari', email: 'lucy.w@email.com', phone: '+254 789 012 345', ticketType: 'Regular', quantity: 1, amount: 3000, status: 'confirmed', checkedIn: false, checkInTime: null },
];

const mockEvent = {
  id: 1,
  title: 'Business Networking Mixer',
  date: '2026-02-22T18:00:00',
  totalTickets: 100,
};

const AttendeeList = () => {
  const { id } = useParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedAttendees, setSelectedAttendees] = useState([]);

  const filteredAttendees = mockAttendees.filter((attendee) => {
    const matchesSearch = 
      attendee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      attendee.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      attendee.phone.includes(searchQuery);
    const matchesStatus = statusFilter === 'all' || attendee.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: mockAttendees.length,
    confirmed: mockAttendees.filter(a => a.status === 'confirmed').length,
    checkedIn: mockAttendees.filter(a => a.checkedIn).length,
    cancelled: mockAttendees.filter(a => a.status === 'cancelled').length,
    totalRevenue: mockAttendees
      .filter(a => a.status === 'confirmed')
      .reduce((sum, a) => sum + a.amount, 0),
  };

  const toggleSelectAll = () => {
    if (selectedAttendees.length === filteredAttendees.length) {
      setSelectedAttendees([]);
    } else {
      setSelectedAttendees(filteredAttendees.map(a => a.id));
    }
  };

  const toggleSelect = (id) => {
    if (selectedAttendees.includes(id)) {
      setSelectedAttendees(selectedAttendees.filter(aid => aid !== id));
    } else {
      setSelectedAttendees([...selectedAttendees, id]);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Link */}
        <Link
          to="/organizer/my-events"
          className="inline-flex items-center gap-2 text-[#6F7287] hover:text-[#F05537] mb-6"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to My Events
        </Link>

        {/* Event Info */}
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <h1 className="text-2xl font-bold text-[#1E0A3C]">{mockEvent.title}</h1>
          <p className="text-[#6F7287]">{formatDate(mockEvent.date)}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 shadow-sm text-center">
            <p className="text-2xl font-bold text-[#1E0A3C]">{stats.total}</p>
            <p className="text-sm text-[#6F7287]">Total</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm text-center">
            <p className="text-2xl font-bold text-green-600">{stats.confirmed}</p>
            <p className="text-sm text-[#6F7287]">Confirmed</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm text-center">
            <p className="text-2xl font-bold text-blue-600">{stats.checkedIn}</p>
            <p className="text-sm text-[#6F7287]">Checked In</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm text-center">
            <p className="text-2xl font-bold text-red-600">{stats.cancelled}</p>
            <p className="text-sm text-[#6F7287]">Cancelled</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm text-center">
            <p className="text-2xl font-bold text-[#F05537]">{formatCurrency(stats.totalRevenue)}</p>
            <p className="text-sm text-[#6F7287]">Revenue</p>
          </div>
        </div>

        {/* Actions & Filters */}
        <div className="bg-white rounded-xl shadow-sm mb-6">
          <div className="p-4 border-b border-[#E6E5E8] flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A9A8B3]" />
              <input
                type="text"
                placeholder="Search attendees..."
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
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>

          {/* Attendees Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#E6E5E8] bg-[#F8F7FA]">
                  <th className="py-3 px-4">
                    <input
                      type="checkbox"
                      checked={selectedAttendees.length === filteredAttendees.length && filteredAttendees.length > 0}
                      onChange={toggleSelectAll}
                      className="w-4 h-4 text-[#F05537] rounded"
                    />
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-[#6F7287]">Attendee</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-[#6F7287]">Ticket</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-[#6F7287]">Amount</th>
                  <th className="text-center py-3 px-4 text-sm font-medium text-[#6F7287]">Status</th>
                  <th className="text-center py-3 px-4 text-sm font-medium text-[#6F7287]">Checked In</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-[#6F7287]">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAttendees.map((attendee) => (
                  <tr key={attendee.id} className="border-b border-[#E6E5E8] last:border-0 hover:bg-[#F8F7FA]">
                    <td className="py-3 px-4">
                      <input
                        type="checkbox"
                        checked={selectedAttendees.includes(attendee.id)}
                        onChange={() => toggleSelect(attendee.id)}
                        className="w-4 h-4 text-[#F05537] rounded"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium text-[#39364F]">{attendee.name}</p>
                        <p className="text-sm text-[#6F7287]">{attendee.email}</p>
                        <p className="text-sm text-[#A9A8B3]">{attendee.phone}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm text-[#39364F]">{attendee.ticketType}</span>
                      <span className="text-sm text-[#6F7287] ml-2">x{attendee.quantity}</span>
                    </td>
                    <td className="py-3 px-4 text-right font-medium text-[#F05537]">
                      {formatCurrency(attendee.amount)}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                        attendee.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {attendee.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      {attendee.checkedIn ? (
                        <div className="flex items-center justify-center gap-1 text-green-600">
                          <Check className="w-4 h-4" />
                          <span className="text-xs">{attendee.checkInTime}</span>
                        </div>
                      ) : (
                        <span className="text-[#A9A8B3]">-</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Button variant="ghost" size="sm">
                        <Mail className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredAttendees.length === 0 && (
            <div className="text-center py-12">
              <Users className="w-12 h-12 text-[#A9A8B3] mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-[#1E0A3C] mb-2">No attendees found</h3>
              <p className="text-[#6F7287]">Try adjusting your search or filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AttendeeList;
