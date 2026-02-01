import { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Calendar,
  Clock,
  MapPin,
  Image as ImageIcon,
  Ticket,
  Plus,
  X,
  ChevronLeft,
  Upload,
  Check,
  Loader2,
  Save,
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { CATEGORIES } from '../../utils/constants';
import { uploadImage, validateImage } from '../../utils/cloudinary';

// Mock event data
const mockEvent = {
  id: 1,
  title: 'Business Networking Mixer',
  description: 'Join us for an evening of networking with top business professionals in Nairobi. This is a great opportunity to connect, share ideas, and build valuable relationships.\n\nHighlights:\n- Meet industry leaders\n- Exchange business cards\n- Enjoy refreshments\n- Door prizes',
  category: 'business',
  date: '2026-02-22',
  startTime: '18:00',
  endTime: '21:00',
  location: 'Villa Rosa Kempinski, Nairobi',
  address: 'Chiromo Road, Westlands, Nairobi',
  imageUrl: '/images/events/event-7.jpg',
  imagePublicId: 'eventhub/events/sample',
  ticketTypes: [
    { name: 'Early Bird', price: '2500', quantity: '50' },
    { name: 'Regular', price: '3000', quantity: '50' },
  ],
};

const EditEvent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  
  const [step, setStep] = useState(1);
  const [uploading, setUploading] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const [saving, setSaving] = useState(false);
  
  const [formData, setFormData] = useState(mockEvent);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageSelect = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const validation = validateImage(file, { maxSize: 5 });
    if (!validation.valid) {
      alert(validation.error);
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewImage(reader.result);
    };
    reader.readAsDataURL(file);

    setUploading(true);
    
    try {
      const result = await uploadImage(file, 'events');
      setFormData({
        ...formData,
        imageUrl: result.url,
        imagePublicId: result.publicId,
      });
    } catch (error) {
      alert('Failed to upload image. Please try again.');
      setPreviewImage(null);
    } finally {
      setUploading(false);
    }
  };

  const handleTicketChange = (index, field, value) => {
    const newTicketTypes = [...formData.ticketTypes];
    newTicketTypes[index][field] = value;
    setFormData({ ...formData, ticketTypes: newTicketTypes });
  };

  const addTicketType = () => {
    setFormData({
      ...formData,
      ticketTypes: [...formData.ticketTypes, { name: '', price: '', quantity: '' }],
    });
  };

  const removeTicketType = (index) => {
    if (formData.ticketTypes.length > 1) {
      const newTicketTypes = formData.ticketTypes.filter((_, i) => i !== index);
      setFormData({ ...formData, ticketTypes: newTicketTypes });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Updated event:', formData);
      alert('Event updated successfully!');
      setSaving(false);
      navigate('/organizer/my-events');
    }, 1000);
  };

  const steps = [
    { number: 1, title: 'Event Details' },
    { number: 2, title: 'Date & Location' },
    { number: 3, title: 'Tickets' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F7FA]">
      {/* Header */}
      <div className="bg-white border-b border-[#E6E5E8]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-[#6F7287] hover:text-[#F05537] transition-colors mb-4"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to My Events
          </button>
          <h1 className="text-2xl font-bold text-[#1E0A3C]">Edit Event</h1>
          <p className="text-[#6F7287]">{formData.title}</p>
        </div>
      </div>

      {/* Progress */}
      <div className="bg-white border-b border-[#E6E5E8]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {steps.map((s, index) => (
              <div key={s.number} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm transition-colors ${
                    step > s.number
                      ? 'bg-green-500 text-white'
                      : step === s.number
                      ? 'bg-[#F05537] text-white'
                      : 'bg-[#E6E5E8] text-[#6F7287]'
                  }`}
                >
                  {step > s.number ? <Check className="w-4 h-4" /> : s.number}
                </div>
                <span className="ml-2 text-sm font-medium hidden sm:block">{s.title}</span>
                {index < steps.length - 1 && (
                  <div className={`w-12 sm:w-24 h-0.5 mx-2 sm:mx-4 ${step > s.number ? 'bg-green-500' : 'bg-[#E6E5E8]'}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {step === 1 && (
            <div className="bg-white rounded-xl p-6 shadow-sm space-y-6">
              <h2 className="text-xl font-semibold text-[#1E0A3C]">Event Details</h2>

              {/* Event Image */}
              <div>
                <label className="block text-sm font-medium text-[#39364F] mb-2">
                  Event Image
                </label>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageSelect}
                  accept="image/*"
                  className="hidden"
                />
                
                {(previewImage || formData.imageUrl) ? (
                  <div className="relative rounded-xl overflow-hidden">
                    <img
                      src={previewImage || formData.imageUrl}
                      alt="Event preview"
                      className="w-full h-64 object-cover"
                    />
                    {uploading && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <div className="text-center text-white">
                          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2" />
                          <p>Uploading...</p>
                        </div>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute bottom-3 right-3 px-4 py-2 bg-white rounded-lg shadow-md hover:bg-gray-50 text-sm font-medium"
                      disabled={uploading}
                    >
                      Change Image
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full border-2 border-dashed border-[#D2D2D6] rounded-xl p-8 text-center hover:border-[#F05537] transition-colors"
                  >
                    <Upload className="w-12 h-12 text-[#A9A8B3] mx-auto mb-4" />
                    <p className="text-[#39364F] font-medium">Click to upload event image</p>
                  </button>
                )}
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-[#39364F] mb-2">Event Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-[#D2D2D6] rounded-lg focus:ring-2 focus:ring-[#F05537] outline-none"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-[#39364F] mb-2">Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-[#D2D2D6] rounded-lg focus:ring-2 focus:ring-[#F05537] outline-none"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-[#39364F] mb-2">Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-[#D2D2D6] rounded-lg focus:ring-2 focus:ring-[#F05537] outline-none resize-none"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="bg-white rounded-xl p-6 shadow-sm space-y-6">
              <h2 className="text-xl font-semibold text-[#1E0A3C]">Date & Location</h2>

              <div>
                <label className="block text-sm font-medium text-[#39364F] mb-2">Date *</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A9A8B3]" />
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-[#D2D2D6] rounded-lg focus:ring-2 focus:ring-[#F05537] outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#39364F] mb-2">Start Time *</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A9A8B3]" />
                    <input
                      type="time"
                      name="startTime"
                      value={formData.startTime}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-[#D2D2D6] rounded-lg focus:ring-2 focus:ring-[#F05537] outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#39364F] mb-2">End Time *</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A9A8B3]" />
                    <input
                      type="time"
                      name="endTime"
                      value={formData.endTime}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-[#D2D2D6] rounded-lg focus:ring-2 focus:ring-[#F05537] outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#39364F] mb-2">Venue Name *</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A9A8B3]" />
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-[#D2D2D6] rounded-lg focus:ring-2 focus:ring-[#F05537] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#39364F] mb-2">Full Address *</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  rows={2}
                  className="w-full px-4 py-3 border border-[#D2D2D6] rounded-lg focus:ring-2 focus:ring-[#F05537] outline-none resize-none"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="bg-white rounded-xl p-6 shadow-sm space-y-6">
              <h2 className="text-xl font-semibold text-[#1E0A3C]">Tickets</h2>

              {formData.ticketTypes.map((ticket, index) => (
                <div key={index} className="border border-[#E6E5E8] rounded-lg p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-[#39364F]">Ticket Type {index + 1}</h3>
                    {formData.ticketTypes.length > 1 && (
                      <button type="button" onClick={() => removeTicketType(index)} className="text-red-500">
                        <X className="w-5 h-5" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm text-[#6F7287] mb-1">Ticket Name *</label>
                      <input
                        type="text"
                        value={ticket.name}
                        onChange={(e) => handleTicketChange(index, 'name', e.target.value)}
                        className="w-full px-3 py-2 border border-[#D2D2D6] rounded-lg focus:ring-2 focus:ring-[#F05537] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-[#6F7287] mb-1">Price (KES) *</label>
                      <input
                        type="number"
                        min="0"
                        value={ticket.price}
                        onChange={(e) => handleTicketChange(index, 'price', e.target.value)}
                        className="w-full px-3 py-2 border border-[#D2D2D6] rounded-lg focus:ring-2 focus:ring-[#F05537] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-[#6F7287] mb-1">Quantity *</label>
                      <input
                        type="number"
                        min="1"
                        value={ticket.quantity}
                        onChange={(e) => handleTicketChange(index, 'quantity', e.target.value)}
                        className="w-full px-3 py-2 border border-[#D2D2D6] rounded-lg focus:ring-2 focus:ring-[#F05537] outline-none"
                      />
                    </div>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={addTicketType}
                className="flex items-center gap-2 text-[#F05537] font-medium hover:text-[#D94E32]"
              >
                <Plus className="w-5 h-5" />
                Add Another Ticket Type
              </button>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between">
            {step > 1 ? (
              <Button type="button" variant="outline" onClick={() => setStep(step - 1)}>
                Previous
              </Button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <Button type="button" onClick={() => setStep(step + 1)} className="bg-[#F05537] hover:bg-[#D94E32]">
                Next
              </Button>
            ) : (
              <Button type="submit" disabled={saving} className="bg-[#F05537] hover:bg-[#D94E32]">
                {saving ? (
                  <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Saving...</>
                ) : (
                  <><Save className="w-4 h-4 mr-2" /> Save Changes</>
                )}
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditEvent;
