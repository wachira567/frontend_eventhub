import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Calendar, MapPin } from 'lucide-react';
import { formatDate, formatPrice, truncateText } from '../../utils/helpers';

const EventCard = ({ event, showBadge = true }) => {
  const [isSaved, setIsSaved] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsSaved(!isSaved);
  };

  // Determine badge based on ticket availability
  const getBadge = () => {
    if (event.ticketsSold >= event.totalTickets) {
      return { text: 'Sold Out', className: 'bg-gray-500' };
    }
    if (event.ticketsSold / event.totalTickets >= 0.9) {
      return { text: 'Almost Full', className: 'bg-orange-500' };
    }
    if (event.ticketsSold / event.totalTickets >= 0.75) {
      return { text: 'Going Fast', className: 'bg-yellow-500' };
    }
    if (event.price === 0) {
      return { text: 'Free', className: 'bg-green-500' };
    }
    return null;
  };

  const badge = showBadge ? getBadge() : null;

  return (
    <Link
      to={`/events/${event.id}`}
      className="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
    >
      {/* Image Container */}
      <div className="relative aspect-[3/2] overflow-hidden bg-gray-100">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse" />
        )}
        <img
          src={event.image}
          alt={event.title}
          className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        
        {/* Badge */}
        {badge && (
          <div className={`absolute top-3 left-3 ${badge.className} text-white text-xs font-semibold px-3 py-1 rounded-full`}>
            {badge.text}
          </div>
        )}

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="absolute top-3 right-3 w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-sm transition-all opacity-0 group-hover:opacity-100"
          aria-label={isSaved ? 'Remove from saved' : 'Save event'}
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isSaved ? 'fill-[#F05537] text-[#F05537]' : 'text-[#6F7287]'
            }`}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Date */}
        <p className="text-[#F05537] text-xs font-semibold uppercase tracking-wide mb-2">
          {formatDate(event.date)}
        </p>

        {/* Title */}
        <h3 className="font-semibold text-[#1E0A3C] text-lg mb-2 line-clamp-2 group-hover:text-[#F05537] transition-colors">
          {truncateText(event.title, 60)}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1 text-[#6F7287] text-sm mb-3">
          <MapPin className="w-4 h-4 flex-shrink-0" />
          <span className="truncate">{event.location}</span>
        </div>

        {/* Price */}
        <p className="font-semibold text-[#1E0A3C]">
          {formatPrice(event.price)}
        </p>

        {/* Organizer */}
        <div className="mt-3 pt-3 border-t border-[#E6E5E8] flex items-center gap-2">
          <div className="w-6 h-6 bg-[#F05537] rounded-full flex items-center justify-center text-white text-xs font-semibold">
            {event.organizer?.charAt(0) || 'E'}
          </div>
          <span className="text-sm text-[#6F7287] truncate">{event.organizer}</span>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
