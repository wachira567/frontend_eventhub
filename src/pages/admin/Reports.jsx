import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, Download, FileText, Calendar, DollarSign, Users, TrendingUp, Filter } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { formatCurrency } from '../../utils/helpers';

// Mock reports data
const mockReports = [
  {
    id: 1,
    name: 'Monthly Revenue Report',
    type: 'Financial',
    description: 'Comprehensive revenue breakdown for the month',
    generatedAt: '2026-01-31',
    size: '2.4 MB',
    format: 'PDF',
  },
  {
    id: 2,
    name: 'User Growth Analysis',
    type: 'Analytics',
    description: 'New user registrations and retention metrics',
    generatedAt: '2026-01-31',
    size: '1.8 MB',
    format: 'XLSX',
  },
  {
    id: 3,
    name: 'Event Performance Report',
    type: 'Events',
    description: 'Top performing events and ticket sales analysis',
    generatedAt: '2026-01-30',
    size: '3.2 MB',
    format: 'PDF',
  },
  {
    id: 4,
    name: 'Organizer Activity Report',
    type: 'Analytics',
    description: 'Organizer engagement and event creation stats',
    generatedAt: '2026-01-29',
    size: '1.5 MB',
    format: 'XLSX',
  },
  {
    id: 5,
    name: 'Payment Transactions Log',
    type: 'Financial',
    description: 'All MPESA and card transactions for the period',
    generatedAt: '2026-01-28',
    size: '5.6 MB',
    format: 'CSV',
  },
  {
    id: 6,
    name: 'Customer Support Report',
    type: 'Support',
    description: 'Ticket resolution times and customer satisfaction',
    generatedAt: '2026-01-27',
    size: '890 KB',
    format: 'PDF',
  },
];

const reportTemplates = [
  {
    id: 'revenue',
    name: 'Revenue Report',
    description: 'Generate a detailed revenue report for a specific period',
    icon: DollarSign,
    color: 'bg-green-100 text-green-600',
  },
  {
    id: 'users',
    name: 'User Analytics',
    description: 'Analyze user growth, engagement, and retention',
    icon: Users,
    color: 'bg-blue-100 text-blue-600',
  },
  {
    id: 'events',
    name: 'Event Performance',
    description: 'Review event metrics and ticket sales data',
    icon: TrendingUp,
    color: 'bg-purple-100 text-purple-600',
  },
  {
    id: 'custom',
    name: 'Custom Report',
    description: 'Build a custom report with your selected metrics',
    icon: FileText,
    color: 'bg-orange-100 text-orange-600',
  },
];

const Reports = () => {
  const [typeFilter, setTypeFilter] = useState('all');
  const [showGenerateModal, setShowGenerateModal] = useState(false);

  const filteredReports = mockReports.filter(
    (report) => typeFilter === 'all' || report.type.toLowerCase() === typeFilter
  );

  const handleDownload = (reportId) => {
    alert(`Downloading report ${reportId}`);
  };

  const handleGenerate = (templateId) => {
    alert(`Generating ${templateId} report...`);
    setShowGenerateModal(false);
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

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h1 className="text-2xl font-bold text-[#1E0A3C]">Reports</h1>
          <Button
            onClick={() => setShowGenerateModal(true)}
            className="bg-[#F05537] hover:bg-[#D94E32]"
          >
            <FileText className="w-4 h-4 mr-2" />
            Generate Report
          </Button>
        </div>

        {/* Report Templates */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {reportTemplates.map((template) => (
            <button
              key={template.id}
              onClick={() => handleGenerate(template.id)}
              className="bg-white rounded-xl p-6 shadow-sm text-left hover:shadow-md transition-shadow"
            >
              <div className={`w-12 h-12 ${template.color} rounded-lg flex items-center justify-center mb-4`}>
                <template.icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-[#1E0A3C] mb-1">{template.name}</h3>
              <p className="text-sm text-[#6F7287]">{template.description}</p>
            </button>
          ))}
        </div>

        {/* Generated Reports */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-6 border-b border-[#E6E5E8]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 className="text-lg font-semibold text-[#1E0A3C]">Generated Reports</h2>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-4 py-2 border border-[#D2D2D6] rounded-lg focus:ring-2 focus:ring-[#F05537] outline-none"
              >
                <option value="all">All Types</option>
                <option value="financial">Financial</option>
                <option value="analytics">Analytics</option>
                <option value="events">Events</option>
                <option value="support">Support</option>
              </select>
            </div>
          </div>

          <div className="p-6">
            <div className="space-y-4">
              {filteredReports.map((report) => (
                <div
                  key={report.id}
                  className="flex items-center justify-between p-4 bg-[#F8F7FA] rounded-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm">
                      <FileText className="w-6 h-6 text-[#F05537]" />
                    </div>
                    <div>
                      <h3 className="font-medium text-[#39364F]">{report.name}</h3>
                      <p className="text-sm text-[#6F7287]">{report.description}</p>
                      <div className="flex items-center gap-3 mt-1 text-xs text-[#A9A8B3]">
                        <span className="px-2 py-0.5 bg-[#E6E5E8] rounded">{report.type}</span>
                        <span>{report.format}</span>
                        <span>{report.size}</span>
                        <span>Generated: {report.generatedAt}</span>
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => handleDownload(report.id)}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              ))}
            </div>

            {filteredReports.length === 0 && (
              <div className="text-center py-12">
                <FileText className="w-12 h-12 text-[#A9A8B3] mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-[#1E0A3C] mb-2">No reports found</h3>
                <p className="text-[#6F7287]">Generate your first report to get started.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Generate Report Modal */}
      {showGenerateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-lg w-full p-6">
            <h2 className="text-xl font-bold text-[#1E0A3C] mb-4">Generate Report</h2>
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-[#39364F] mb-2">Report Type</label>
                <select className="w-full px-4 py-3 border border-[#D2D2D6] rounded-lg focus:ring-2 focus:ring-[#F05537] outline-none">
                  <option>Revenue Report</option>
                  <option>User Analytics</option>
                  <option>Event Performance</option>
                  <option>Custom Report</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#39364F] mb-2">Start Date</label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 border border-[#D2D2D6] rounded-lg focus:ring-2 focus:ring-[#F05537] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#39364F] mb-2">End Date</label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 border border-[#D2D2D6] rounded-lg focus:ring-2 focus:ring-[#F05537] outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#39364F] mb-2">Format</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="format" value="pdf" defaultChecked className="text-[#F05537]" />
                    <span>PDF</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="format" value="excel" className="text-[#F05537]" />
                    <span>Excel</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="format" value="csv" className="text-[#F05537]" />
                    <span>CSV</span>
                  </label>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setShowGenerateModal(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={() => handleGenerate('custom')}
                className="flex-1 bg-[#F05537] hover:bg-[#D94E32]"
              >
                Generate
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;
