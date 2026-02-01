import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, TrendingUp, Users, DollarSign, Eye, Calendar, Ticket, BarChart3, ArrowUp, ArrowDown } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { formatCurrency, formatDate } from '../../utils/helpers';

// Mock analytics data
const mockAnalytics = {
  event: {
    id: 1,
    title: 'Business Networking Mixer',
    date: '2026-02-22T18:00:00',
    image: '/images/events/event-7.jpg',
  },
  summary: {
    totalViews: 1250,
    uniqueVisitors: 890,
    ticketsSold: 85,
    totalTickets: 100,
    revenue: 255000,
    conversionRate: 9.6,
  },
  ticketSales: [
    { type: 'Early Bird', sold: 50, total: 50, revenue: 125000 },
    { type: 'Regular', sold: 35, total: 50, revenue: 130000 },
  ],
  dailySales: [
    { date: '2026-01-15', tickets: 5, revenue: 12500 },
    { date: '2026-01-16', tickets: 8, revenue: 20000 },
    { date: '2026-01-17', tickets: 12, revenue: 30000 },
    { date: '2026-01-18', tickets: 15, revenue: 37500 },
    { date: '2026-01-19', tickets: 10, revenue: 25000 },
    { date: '2026-01-20', tickets: 20, revenue: 50000 },
    { date: '2026-01-21', tickets: 15, revenue: 37500 },
  ],
  trafficSources: [
    { source: 'Direct', percentage: 45 },
    { source: 'Social Media', percentage: 30 },
    { source: 'Email', percentage: 15 },
    { source: 'Referral', percentage: 10 },
  ],
};

const EventAnalytics = () => {
  const { id } = useParams();
  const [timeRange, setTimeRange] = useState('7d');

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

        {/* Event Header */}
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <div className="flex items-center gap-6">
            <img
              src={mockAnalytics.event.image}
              alt={mockAnalytics.event.title}
              className="w-24 h-24 rounded-lg object-cover"
            />
            <div>
              <h1 className="text-2xl font-bold text-[#1E0A3C]">{mockAnalytics.event.title}</h1>
              <p className="text-[#6F7287]">{formatDate(mockAnalytics.event.date)}</p>
            </div>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Eye className="w-5 h-5 text-blue-600" />
              </div>
              <p className="text-sm text-[#6F7287]">Total Views</p>
            </div>
            <p className="text-2xl font-bold text-[#1E0A3C]">{mockAnalytics.summary.totalViews}</p>
            <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
              <ArrowUp className="w-3 h-3" /> +12% from last week
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Ticket className="w-5 h-5 text-purple-600" />
              </div>
              <p className="text-sm text-[#6F7287]">Tickets Sold</p>
            </div>
            <p className="text-2xl font-bold text-[#1E0A3C]">
              {mockAnalytics.summary.ticketsSold}/{mockAnalytics.summary.totalTickets}
            </p>
            <div className="w-full bg-[#E6E5E8] rounded-full h-2 mt-2">
              <div
                className="bg-[#F05537] h-2 rounded-full"
                style={{ width: `${(mockAnalytics.summary.ticketsSold / mockAnalytics.summary.totalTickets) * 100}%` }}
              />
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-sm text-[#6F7287]">Revenue</p>
            </div>
            <p className="text-2xl font-bold text-[#1E0A3C]">{formatCurrency(mockAnalytics.summary.revenue)}</p>
            <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
              <ArrowUp className="w-3 h-3" /> +8% from last week
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-orange-600" />
              </div>
              <p className="text-sm text-[#6F7287]">Conversion</p>
            </div>
            <p className="text-2xl font-bold text-[#1E0A3C]">{mockAnalytics.summary.conversionRate}%</p>
            <p className="text-xs text-[#6F7287] mt-1">Views to sales</p>
          </div>
        </div>

        {/* Ticket Sales Breakdown */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-[#1E0A3C] mb-4">Ticket Sales by Type</h2>
            <div className="space-y-4">
              {mockAnalytics.ticketSales.map((ticket) => (
                <div key={ticket.type} className="flex items-center justify-between p-4 bg-[#F8F7FA] rounded-lg">
                  <div>
                    <p className="font-medium text-[#39364F]">{ticket.type}</p>
                    <p className="text-sm text-[#6F7287]">{ticket.sold}/{ticket.total} sold</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-[#F05537]">{formatCurrency(ticket.revenue)}</p>
                    <div className="w-24 bg-[#E6E5E8] rounded-full h-2 mt-1">
                      <div
                        className="bg-[#F05537] h-2 rounded-full"
                        style={{ width: `${(ticket.sold / ticket.total) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-[#1E0A3C] mb-4">Traffic Sources</h2>
            <div className="space-y-4">
              {mockAnalytics.trafficSources.map((source) => (
                <div key={source.source} className="flex items-center gap-4">
                  <div className="w-24 text-sm text-[#6F7287]">{source.source}</div>
                  <div className="flex-1 bg-[#F8F7FA] rounded-full h-4 overflow-hidden">
                    <div
                      className="bg-[#F05537] h-full rounded-full"
                      style={{ width: `${source.percentage}%` }}
                    />
                  </div>
                  <div className="w-12 text-right text-sm font-medium text-[#39364F]">{source.percentage}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Daily Sales */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[#1E0A3C]">Daily Sales</h2>
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-3 py-2 border border-[#D2D2D6] rounded-lg text-sm"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
            </select>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#E6E5E8]">
                  <th className="text-left py-3 px-4 text-sm font-medium text-[#6F7287]">Date</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-[#6F7287]">Tickets</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-[#6F7287]">Revenue</th>
                </tr>
              </thead>
              <tbody>
                {mockAnalytics.dailySales.map((day, index) => (
                  <tr key={day.date} className="border-b border-[#E6E5E8] last:border-0">
                    <td className="py-3 px-4 text-[#39364F]">{formatDate(day.date)}</td>
                    <td className="py-3 px-4 text-right text-[#39364F]">{day.tickets}</td>
                    <td className="py-3 px-4 text-right font-medium text-[#F05537]">{formatCurrency(day.revenue)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventAnalytics;
