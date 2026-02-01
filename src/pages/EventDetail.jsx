import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Clock, Users, Share2, Heart, ChevronLeft, Minus, Plus, Check } from 'lucide-react';
import { Button } from '../components/ui/button';
import { formatDate, formatTime, formatCurrency } from '../utils/helpers';

// Mock event data
const mockEvent = {
  id: 1,
  title: 'Soulful Jazz Night: Live Saxophone Performance',
  date: '2026-02-15T19:00:00',
  endDate: '2026-02-15T23:00:00',
  location: 'Carnivore Restaurant, Nairobi',
  address: 'Langata Road, Nairobi, Kenya',
  price: 2500,
  image: '/images/events/event-1.jpg',
  organizer: 'Jazz Kenya',
  organizerImage: '/images/events/event-1.jpg',
  ticketsSold: 180,
  totalTickets: 200,
  description: `Join us for an unforgettable evening of soulful jazz music featuring Kenya's finest saxophonists. This intimate performance will take you on a musical journey through classic jazz standards and contemporary African jazz fusion.

  The evening begins with a welcome cocktail reception at 6:30 PM, followed by the main performance at 7:30 PM. Our featured artists include renowned saxophonist John Kimani and his quartet, who will be performing selections from their latest album.

  What to expect:
  - 3-hour live jazz performance
  - Complimentary welcome drink
  - Gourmet dinner options available
  - Intimate venue with excellent acoustics
  - Meet and greet with the artists after the show

  Dress code: Smart casual
  
  Don't miss this opportunity to experience world-class jazz in an intimate setting!`,
  tags: ['Jazz', 'Live Music', 'Concert', 'Fine Dining'],
  ticketTypes: [
    { id: 'early', name: 'Early Bird', price: 2000, available: 20 },
    { id: 'regular', name: 'Regular', price: 2500, available: 50 },
    { id: 'vip', name: 'VIP (Includes Dinner)', price: 5000, available: 10 },
  ],
};

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedTicket, setSelectedTicket] = useState(mockEvent.ticketTypes[1]);
  const [quantity, setQuantity] = useState(1);
  const [isSaved, setIsSaved] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleQuantityChange = (delta) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  const handlePurchase = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const totalPrice = selectedTicket.price * quantity;

  return (
    <div className="min-h-screen bg-[#F8F7FA]">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[#6F7287] hover:text-[#F05537] transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to events
        </button>
      </div>

      {/* Hero Image */}
      <div className="relative h-[300px] lg:h-[400px]">
        <img
          src={mockEvent.image}
          alt={mockEvent.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl p-6 lg:p-8 shadow-sm">
              {/* Date Badge */}
              <div className="inline-flex items-center gap-2 bg-[#F05537]/10 text-[#F05537] px-4 py-2 rounded-full text-sm font-medium mb-4">
                <Calendar className="w-4 h-4" />
                {formatDate(mockEvent.date)}
              </div>

              {/* Title */}
              <h1 className="text-2xl lg:text-3xl font-bold text-[#1E0A3C] mb-4">
                {mockEvent.title}
              </h1>

              {/* Organizer */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#F05537] rounded-full flex items-center justify-center text-white font-semibold">
                  {mockEvent.organizer.charAt(0)}
                </div>
                <div>
                  <p className="text-sm text-[#6F7287]">Organized by</p>
                  <p className="font-medium text-[#39364F]">{mockEvent.organizer}</p>
                </div>
              </div>

              {/* Event Details */}
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-[#F8F7FA] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-[#F05537]" />
                  </div>
                  <div>
                    <p className="font-medium text-[#39364F]">Time</p>
                    <p className="text-sm text-[#6F7287]">
                      {formatTime(mockEvent.date)} - {formatTime(mockEvent.endDate)}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-[#F8F7FA] rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-[#F05537]" />
                  </div>
                  <div>
                    <p className="font-medium text-[#39364F]">Location</p>
                    <p className="text-sm text-[#6F7287]">{mockEvent.location}</p>
                    <p className="text-sm text-[#A9A8B3]">{mockEvent.address}</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-[#1E0A3C] mb-4">About this event</h2>
                <div className="prose prose-sm max-w-none text-[#6F7287] whitespace-pre-line">
                  {mockEvent.description}
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {mockEvent.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-[#F8F7FA] text-[#6F7287] rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Ticket Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-sm sticky top-24">
              <h2 className="text-lg font-semibold text-[#1E0A3C] mb-4">Get Tickets</h2>

              {/* Ticket Types */}
              <div className="space-y-3 mb-6">
                {mockEvent.ticketTypes.map((ticket) => (
                  <button
                    key={ticket.id}
                    onClick={() => setSelectedTicket(ticket)}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-colors ${
                      selectedTicket.id === ticket.id
                        ? 'border-[#F05537] bg-[#FFF5F3]'
                        : 'border-[#E6E5E8] hover:border-[#D2D2D6]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-[#39364F]">{ticket.name}</p>
                        <p className="text-sm text-[#6F7287]">{ticket.available} available</p>
                      </div>
                      <p className="font-semibold text-[#F05537]">
                        {formatCurrency(ticket.price)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              {/* Quantity */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-[#39364F]">Quantity</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                    className="w-8 h-8 rounded-full border border-[#D2D2D6] flex items-center justify-center disabled:opacity-50 hover:border-[#F05537]"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-medium">{quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= 10}
                    className="w-8 h-8 rounded-full border border-[#D2D2D6] flex items-center justify-center disabled:opacity-50 hover:border-[#F05537]"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Total */}
              <div className="flex items-center justify-between mb-6 pt-4 border-t border-[#E6E5E8]">
                <span className="font-semibold text-[#39364F]">Total</span>
                <span className="text-xl font-bold text-[#F05537]">
                  {formatCurrency(totalPrice)}
                </span>
              </div>

              {/* Purchase Button */}
              <Button
                onClick={handlePurchase}
                className="w-full bg-[#F05537] hover:bg-[#D94E32] text-white py-6 h-auto text-lg font-semibold mb-4"
              >
                Get Tickets
              </Button>

              {/* Success Message */}
              {showSuccess && (
                <div className="flex items-center gap-2 text-[#00A600] text-sm mb-4">
                  <Check className="w-4 h-4" />
                  Added to cart! Proceed to checkout.
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setIsSaved(!isSaved)}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 border rounded-lg transition-colors ${
                    isSaved
                      ? 'border-[#F05537] text-[#F05537]'
                      : 'border-[#D2D2D6] text-[#6F7287] hover:border-[#F05537]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                  {isSaved ? 'Saved' : 'Save'}
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-3 border border-[#D2D2D6] text-[#6F7287] rounded-lg hover:border-[#F05537] transition-colors">
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
              </div>

              {/* Availability Info */}
              <div className="mt-6 pt-4 border-t border-[#E6E5E8]">
                <div className="flex items-center gap-2 text-sm text-[#6F7287]">
                  <Users className="w-4 h-4" />
                  <span>{mockEvent.ticketsSold} / {mockEvent.totalTickets} tickets sold</span>
                </div>
                <div className="mt-2 w-full bg-[#E6E5E8] rounded-full h-2">
                  <div
                    className="bg-[#F05537] h-2 rounded-full transition-all"
                    style={{ width: `${(mockEvent.ticketsSold / mockEvent.totalTickets) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;
