import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Users, Calendar, TrendingUp, DollarSign, Shield, Activity, ChevronRight, AlertTriangle, CheckCircle } from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';

// Mock data
const stats = {
  totalUsers: 12580,
  totalEvents: 342,
  activeEvents: 128,
  pendingEvents: 15,
  totalRevenue: 15800000,
  monthlyGrowth: 23,
};

const recentEvents = [
  { id: 1, title: 'Tech Summit 2026', organizer: 'Tech Africa', status: 'pending', date: '2026-02-20' },
  { id: 2, title: 'Food Festival Nairobi', organizer: 'Foodies Kenya', status: 'approved', date: '2026-02-25' },
  { id: 3, title: 'Marathon 2026', organizer: 'Athletics Kenya', status: 'pending', date: '2026-03-08' },
];

const recentUsers = [
  { id: 1, name: 'John Kamau', email: 'john@email.com', role: 'attendee', joined: '2 hours ago' },
  { id: 2, name: 'Sarah Events', email: 'sarah@events.com', role: 'organizer', joined: '5 hours ago' },
  { id: 3, name: 'Mike Organizers', email: 'mike@org.com', role: 'organizer', joined: '1 day ago' },
];

const sidebarItems = [
  { to: '/admin', icon: Activity, label: 'Overview', active: true },
  { to: '/admin/users', icon: Users, label: 'User Management', active: false },
  { to: '/admin/events', icon: Calendar, label: 'Event Moderation', active: false },
  { to: '/admin/analytics', icon: TrendingUp, label: 'Analytics', active: false },
  { to: '/admin/reports', icon: Shield, label: 'Reports', active: false },
];

const AdminDashboard = () => {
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
                  <div className="w-14 h-14 bg-red-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                    {user?.name?.charAt(0) || 'A'}
                  </div>
                  <div>
                    <p className="font-semibold text-[#1E0A3C]">{user?.name || 'Admin'}</p>
                    <p className="text-sm text-[#6F7287]">{user?.email}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 bg-red-100 text-red-700 rounded text-xs uppercase font-bold">
                      Administrator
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
            <div className="bg-gradient-to-r from-red-600 to-red-800 rounded-xl p-6 text-white">
              <h1 className="text-2xl font-bold mb-2">
                Admin Dashboard
              </h1>
              <p className="text-white/70">
                Manage users, moderate events, and monitor platform performance.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <p className="text-sm text-[#6F7287]">Total Users</p>
                <p className="text-2xl font-bold text-[#1E0A3C]">{stats.totalUsers.toLocaleString()}</p>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <p className="text-sm text-[#6F7287]">Total Events</p>
                <p className="text-2xl font-bold text-[#1E0A3C]">{stats.totalEvents}</p>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <p className="text-sm text-[#6F7287]">Active Events</p>
                <p className="text-2xl font-bold text-green-600">{stats.activeEvents}</p>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <p className="text-sm text-[#6F7287]">Pending</p>
                <p className="text-2xl font-bold text-orange-500">{stats.pendingEvents}</p>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <p className="text-sm text-[#6F7287]">Revenue</p>
                <p className="text-2xl font-bold text-[#F05537]">{formatCurrency(stats.totalRevenue)}</p>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <p className="text-sm text-[#6F7287]">Growth</p>
                <p className="text-2xl font-bold text-green-600">+{stats.monthlyGrowth}%</p>
              </div>
            </div>

            {/* Pending Events Alert */}
            {stats.pendingEvents > 0 && (
              <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 flex items-center gap-4">
                <AlertTriangle className="w-8 h-8 text-orange-500" />
                <div className="flex-1">
                  <p className="font-semibold text-orange-800">
                    {stats.pendingEvents} events pending approval
                  </p>
                  <p className="text-sm text-orange-600">
                    Review and approve events waiting for moderation.
                  </p>
                </div>
                <Link to="/admin/events">
                  <Button className="bg-orange-500 hover:bg-orange-600">
                    Review Now
                  </Button>
                </Link>
              </div>
            )}

            {/* Two Column Layout */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Recent Events */}
              <div className="bg-white rounded-xl shadow-sm">
                <div className="p-6 border-b border-[#E6E5E8] flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-[#1E0A3C]">Recent Events</h2>
                  <Link to="/admin/events" className="text-[#F05537] hover:text-[#D94E32] text-sm font-medium">
                    View All
                  </Link>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {recentEvents.map((event) => (
                      <div key={event.id} className="flex items-center justify-between p-4 bg-[#F8F7FA] rounded-lg">
                        <div>
                          <p className="font-medium text-[#39364F]">{event.title}</p>
                          <p className="text-sm text-[#6F7287]">{event.organizer} • {event.date}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                          event.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                        }`}>
                          {event.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Users */}
              <div className="bg-white rounded-xl shadow-sm">
                <div className="p-6 border-b border-[#E6E5E8] flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-[#1E0A3C]">New Users</h2>
                  <Link to="/admin/users" className="text-[#F05537] hover:text-[#D94E32] text-sm font-medium">
                    View All
                  </Link>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {recentUsers.map((user) => (
                      <div key={user.id} className="flex items-center justify-between p-4 bg-[#F8F7FA] rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-[#F05537] rounded-full flex items-center justify-center text-white font-semibold">
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-medium text-[#39364F]">{user.name}</p>
                            <p className="text-sm text-[#6F7287]">{user.email}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                            user.role === 'organizer' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                          }`}>
                            {user.role}
                          </span>
                          <p className="text-xs text-[#A9A8B3] mt-1">{user.joined}</p>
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
    </div>
  );
};

export default AdminDashboard;
