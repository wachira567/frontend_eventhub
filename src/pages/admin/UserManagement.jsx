import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Ban, CheckCircle, UserCog, ChevronLeft, Shield, Mail, MoreVertical, Download } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { ROLES } from '../../utils/constants';

// Mock users data
const mockUsers = [
  { id: 1, name: 'John Kamau', email: 'john.kamau@email.com', phone: '+254 712 345 678', role: 'attendee', status: 'active', joined: '2025-01-15', eventsAttended: 12 },
  { id: 2, name: 'Sarah Events Ltd', email: 'sarah@events.co.ke', phone: '+254 723 456 789', role: 'organizer', status: 'active', joined: '2024-12-20', eventsCreated: 8 },
  { id: 3, name: 'Mike Organizers', email: 'mike@organizers.com', phone: '+254 734 567 890', role: 'organizer', status: 'suspended', joined: '2024-11-10', eventsCreated: 3 },
  { id: 4, name: 'Grace Muthoni', email: 'grace.m@email.com', phone: '+254 745 678 901', role: 'attendee', status: 'active', joined: '2025-01-20', eventsAttended: 5 },
  { id: 5, name: 'Peter Admin', email: 'peter@eventhub.co.ke', phone: '+254 756 789 012', role: 'admin', status: 'active', joined: '2024-01-01', eventsCreated: 0 },
  { id: 6, name: 'Esther Akinyi', email: 'esther.a@email.com', phone: '+254 767 890 123', role: 'attendee', status: 'inactive', joined: '2025-01-10', eventsAttended: 0 },
  { id: 7, name: 'David Kimani', email: 'david.k@events.com', phone: '+254 778 901 234', role: 'organizer', status: 'active', joined: '2024-10-15', eventsCreated: 15 },
  { id: 8, name: 'Lucy Wangari', email: 'lucy.w@email.com', phone: '+254 789 012 345', role: 'attendee', status: 'active', joined: '2025-01-25', eventsAttended: 3 },
];

const UserManagement = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedUsers, setSelectedUsers] = useState([]);

  const filteredUsers = mockUsers.filter((user) => {
    const matchesSearch = 
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.phone.includes(searchQuery);
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const toggleSelectAll = () => {
    if (selectedUsers.length === filteredUsers.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(filteredUsers.map(u => u.id));
    }
  };

  const toggleSelect = (id) => {
    if (selectedUsers.includes(id)) {
      setSelectedUsers(selectedUsers.filter(uid => uid !== id));
    } else {
      setSelectedUsers([...selectedUsers, id]);
    }
  };

  const handleBan = (userId) => {
    alert(`User ${userId} banned`);
  };

  const handleActivate = (userId) => {
    alert(`User ${userId} activated`);
  };

  const handleChangeRole = (userId, newRole) => {
    alert(`User ${userId} role changed to ${newRole}`);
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
              <h1 className="text-2xl font-bold text-[#1E0A3C]">User Management</h1>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export Users
              </Button>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 mt-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A9A8B3]" />
                <input
                  type="text"
                  placeholder="Search users..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-[#D2D2D6] rounded-lg focus:ring-2 focus:ring-[#F05537] outline-none"
                />
              </div>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="px-4 py-2 border border-[#D2D2D6] rounded-lg focus:ring-2 focus:ring-[#F05537] outline-none"
              >
                <option value="all">All Roles</option>
                <option value="attendee">Attendee</option>
                <option value="organizer">Organizer</option>
                <option value="admin">Admin</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-[#D2D2D6] rounded-lg focus:ring-2 focus:ring-[#F05537] outline-none"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="suspended">Suspended</option>
              </select>
            </div>
          </div>

          {/* Users Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#E6E5E8] bg-[#F8F7FA]">
                  <th className="py-3 px-4">
                    <input
                      type="checkbox"
                      checked={selectedUsers.length === filteredUsers.length && filteredUsers.length > 0}
                      onChange={toggleSelectAll}
                      className="w-4 h-4 text-[#F05537] rounded"
                    />
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-[#6F7287]">User</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-[#6F7287]">Role</th>
                  <th className="text-center py-3 px-4 text-sm font-medium text-[#6F7287]">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-[#6F7287]">Joined</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-[#6F7287]">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b border-[#E6E5E8] last:border-0 hover:bg-[#F8F7FA]">
                    <td className="py-3 px-4">
                      <input
                        type="checkbox"
                        checked={selectedUsers.includes(user.id)}
                        onChange={() => toggleSelect(user.id)}
                        className="w-4 h-4 text-[#F05537] rounded"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#F05537] rounded-full flex items-center justify-center text-white font-semibold">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-[#39364F]">{user.name}</p>
                          <p className="text-sm text-[#6F7287]">{user.email}</p>
                          <p className="text-sm text-[#A9A8B3]">{user.phone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <select
                        value={user.role}
                        onChange={(e) => handleChangeRole(user.id, e.target.value)}
                        className="px-3 py-1 border border-[#D2D2D6] rounded-lg text-sm focus:ring-2 focus:ring-[#F05537] outline-none"
                      >
                        <option value="attendee">Attendee</option>
                        <option value="organizer">Organizer</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                        user.status === 'active' ? 'bg-green-100 text-green-700' :
                        user.status === 'suspended' ? 'bg-red-100 text-red-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-[#6F7287]">{user.joined}</td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {user.status === 'active' ? (
                          <button
                            onClick={() => handleBan(user.id)}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                            title="Ban User"
                          >
                            <Ban className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            onClick={() => handleActivate(user.id)}
                            className="p-2 text-green-500 hover:bg-green-50 rounded-lg"
                            title="Activate User"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredUsers.length === 0 && (
            <div className="text-center py-12">
              <Shield className="w-12 h-12 text-[#A9A8B3] mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-[#1E0A3C] mb-2">No users found</h3>
              <p className="text-[#6F7287]">Try adjusting your search or filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserManagement;
