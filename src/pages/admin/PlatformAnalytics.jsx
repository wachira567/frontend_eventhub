import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, TrendingUp, Users, Calendar, DollarSign, Eye, Ticket, ArrowUp, ArrowDown, BarChart3 } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { formatCurrency } from '../../utils/helpers';

// Mock analytics data
const mockAnalytics = {
  overview: {
    totalUsers: 12580,
    userGrowth: 15,
    totalEvents: 342,
    eventGrowth: 8,
    totalRevenue: 15800000,
    revenueGrowth: 23,
    totalTickets: 45600,
    ticketGrowth: 12,
  },
  monthlyRevenue: [
    { month: 'Jan', revenue: 1200000, tickets: 3200 },
    { month: 'Feb', revenue: 1500000, tickets: 4100 },
    { month: 'Mar', revenue: 1800000, tickets: 4800 },
    { month: 'Apr', revenue: 1400000, tickets: 3600 },
    { month: 'May', revenue: 2100000, tickets: 5200 },
    { month: 'Jun', revenue: 2300000, tickets: 5800 },
  ],
  topEvents: [
    { id: 1, title: 'Tech Summit 2026', organizer: 'Tech Africa', revenue: 850000, tickets: 350 },
    { id: 2, title: 'Food Festival Nairobi', organizer: 'Foodies Kenya', revenue: 720000, tickets: 480 },
    { id: 3, title: 'Marathon 2026', organizer: 'Athletics Kenya', revenue: 650000, tickets: 2800 },
    { id: 4, title: 'Jazz Night', organizer: 'Jazz Kenya', revenue: 450000, tickets: 180 },
    { id: 5, title: 'Business Mixer', organizer: 'Business Hub', revenue: 255000, tickets: 85 },
  ],
  topOrganizers: [
    { id: 1, name: 'Tech Africa', events: 12, revenue: 2100000, rating: 4.8 },
    { id: 2, name: 'Foodies Kenya', events: 8, revenue: 1850000, rating: 4.6 },
    { id: 3, name: 'Athletics Kenya', events: 5, revenue: 1650000, rating: 4.9 },
    { id: 4, name: 'Jazz Kenya', events: 15, revenue: 1200000, rating: 4.5 },
    { id: 5, name: 'Business Hub', events: 10, revenue: 980000, rating: 4.7 },
  ],
  userStats: {
    newUsers: 450,
    activeUsers: 8200,
    churnRate: 2.5,
    avgEventsPerUser: 3.2,
  },
};

const PlatformAnalytics = () => {
  const [timeRange, setTimeRange] = useState('6m');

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

        <h1 className="text-2xl font-bold text-[#1E0A3C] mb-6">Platform Analytics</h1>

        {/* Overview Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <p className="text-sm text-[#6F7287]">Total Users</p>
            </div>
            <p className="text-2xl font-bold text-[#1E0A3C]">{mockAnalytics.overview.totalUsers.toLocaleString()}</p>
            <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
              <ArrowUp className="w-3 h-3" /> +{mockAnalytics.overview.userGrowth}%
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-purple-600" />
              </div>
              <p className="text-sm text-[#6F7287]">Total Events</p>
            </div>
            <p className="text-2xl font-bold text-[#1E0A3C]">{mockAnalytics.overview.totalEvents}</p>
            <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
              <ArrowUp className="w-3 h-3" /> +{mockAnalytics.overview.eventGrowth}%
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-sm text-[#6F7287]">Revenue</p>
            </div>
            <p className="text-2xl font-bold text-[#1E0A3C]">{formatCurrency(mockAnalytics.overview.totalRevenue)}</p>
            <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
              <ArrowUp className="w-3 h-3" /> +{mockAnalytics.overview.revenueGrowth}%
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Ticket className="w-5 h-5 text-orange-600" />
              </div>
              <p className="text-sm text-[#6F7287]">Tickets Sold</p>
            </div>
            <p className="text-2xl font-bold text-[#1E0A3C]">{mockAnalytics.overview.totalTickets.toLocaleString()}</p>
            <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
              <ArrowUp className="w-3 h-3" /> +{mockAnalytics.overview.ticketGrowth}%
            </p>
          </div>
        </div>

        {/* Monthly Revenue */}
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[#1E0A3C]">Monthly Revenue</h2>
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-3 py-2 border border-[#D2D2D6] rounded-lg text-sm"
            >
              <option value="6m">Last 6 months</option>
              <option value="1y">Last year</option>
              <option value="all">All time</option>
            </select>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#E6E5E8]">
                  <th className="text-left py-3 px-4 text-sm font-medium text-[#6F7287]">Month</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-[#6F7287]">Revenue</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-[#6F7287]">Tickets</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-[#6F7287]">Avg. Ticket Price</th>
                </tr>
              </thead>
              <tbody>
                {mockAnalytics.monthlyRevenue.map((month) => (
                  <tr key={month.month} className="border-b border-[#E6E5E8] last:border-0">
                    <td className="py-3 px-4 text-[#39364F] font-medium">{month.month}</td>
                    <td className="py-3 px-4 text-right font-medium text-[#F05537]">{formatCurrency(month.revenue)}</td>
                    <td className="py-3 px-4 text-right text-[#39364F]">{month.tickets.toLocaleString()}</td>
                    <td className="py-3 px-4 text-right text-[#6F7287]">{formatCurrency(month.revenue / month.tickets)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Top Events */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-[#1E0A3C] mb-4">Top Events by Revenue</h2>
            <div className="space-y-4">
              {mockAnalytics.topEvents.map((event, index) => (
                <div key={event.id} className="flex items-center justify-between p-4 bg-[#F8F7FA] rounded-lg">
                  <div className="flex items-center gap-4">
                    <span className="w-8 h-8 bg-[#F05537] text-white rounded-full flex items-center justify-center font-bold">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-medium text-[#39364F]">{event.title}</p>
                      <p className="text-sm text-[#6F7287]">{event.organizer}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-[#F05537]">{formatCurrency(event.revenue)}</p>
                    <p className="text-sm text-[#6F7287]">{event.tickets} tickets</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Organizers */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-[#1E0A3C] mb-4">Top Organizers</h2>
            <div className="space-y-4">
              {mockAnalytics.topOrganizers.map((organizer, index) => (
                <div key={organizer.id} className="flex items-center justify-between p-4 bg-[#F8F7FA] rounded-lg">
                  <div className="flex items-center gap-4">
                    <span className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-medium text-[#39364F]">{organizer.name}</p>
                      <p className="text-sm text-[#6F7287]">{organizer.events} events • {organizer.rating} rating</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-[#F05537]">{formatCurrency(organizer.revenue)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlatformAnalytics;
