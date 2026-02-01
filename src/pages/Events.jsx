import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, MapPin, Calendar, X } from 'lucide-react';
import EventCard from '../components/events/EventCard';
import { Button } from '../components/ui/button';
import { CATEGORIES } from '../utils/constants';

// Extended mock events
const allEvents = [
  {
    id: 1,
    title: 'Soulful Jazz Night: Live Saxophone Performance',
    date: '2026-02-15T19:00:00',
    location: 'Carnivore Restaurant, Nairobi',
    price: 2500,
    image: '/images/events/event-1.jpg',
    organizer: 'Jazz Kenya',
    ticketsSold: 180,
    totalTickets: 200,
    category: 'music',
  },
  {
    id: 2,
    title: 'Tech Summit 2026: Future of AI in Africa',
    date: '2026-02-20T09:00:00',
    location: 'Sarit Centre, Nairobi',
    price: 5000,
    image: '/images/events/event-2.jpg',
    organizer: 'Tech Africa',
    ticketsSold: 350,
    totalTickets: 400,
    category: 'business',
  },
  {
    id: 3,
    title: 'Nairobi Food Festival: Taste of East Africa',
    date: '2026-02-25T12:00:00',
    location: 'Uhuru Gardens, Nairobi',
    price: 1500,
    image: '/images/events/event-3.jpg',
    organizer: 'Foodies Kenya',
    ticketsSold: 450,
    totalTickets: 500,
    category: 'food',
  },
  {
    id: 4,
    title: 'Sunset Yoga & Meditation Retreat',
    date: '2026-02-18T17:30:00',
    location: 'Karura Forest, Nairobi',
    price: 1000,
    image: '/images/events/event-4.jpg',
    organizer: 'Wellness Hub',
    ticketsSold: 45,
    totalTickets: 60,
    category: 'hobbies',
  },
  {
    id: 5,
    title: 'Contemporary Art Exhibition: African Voices',
    date: '2026-03-01T10:00:00',
    location: 'GoDown Arts Centre, Nairobi',
    price: 500,
    image: '/images/events/event-5.jpg',
    organizer: 'Art Collective',
    ticketsSold: 120,
    totalTickets: 300,
    category: 'arts',
  },
  {
    id: 6,
    title: 'Nairobi Marathon 2026: Run for Charity',
    date: '2026-03-08T06:00:00',
    location: 'Nyayo Stadium, Nairobi',
    price: 2000,
    image: '/images/events/event-6.jpg',
    organizer: 'Athletics Kenya',
    ticketsSold: 2800,
    totalTickets: 5000,
    category: 'hobbies',
  },
  {
    id: 7,
    title: 'Business Networking Mixer: Entrepreneurs Unite',
    date: '2026-02-22T18:00:00',
    location: 'Villa Rosa Kempinski, Nairobi',
    price: 3000,
    image: '/images/events/event-7.jpg',
    organizer: 'Business Hub',
    ticketsSold: 85,
    totalTickets: 100,
    category: 'business',
  },
  {
    id: 8,
    title: 'Comedy Night: Laughs & Giggles',
    date: '2026-02-28T20:00:00',
    location: 'KNT Theatre, Nairobi',
    price: 1500,
    image: '/images/events/event-8.jpg',
    organizer: 'Comedy Kenya',
    ticketsSold: 200,
    totalTickets: 250,
    category: 'arts',
  },
  {
    id: 9,
    title: 'Afrobeat Music Festival 2026',
    date: '2026-03-15T16:00:00',
    location: 'Mombasa Beach, Mombasa',
    price: 3500,
    image: '/images/events/event-9.jpg',
    organizer: 'Mombasa Events',
    ticketsSold: 1200,
    totalTickets: 3000,
    category: 'music',
  },
  {
    id: 10,
    title: 'Digital Marketing Masterclass',
    date: '2026-02-25T09:00:00',
    location: 'iHub Nairobi',
    price: 8000,
    image: '/images/events/event-10.jpg',
    organizer: 'Digital Academy',
    ticketsSold: 45,
    totalTickets: 50,
    category: 'business',
  },
  {
    id: 11,
    title: 'Wine Tasting Experience',
    date: '2026-03-05T18:00:00',
    location: 'Tamarind Tree Hotel, Nairobi',
    price: 4500,
    image: '/images/events/event-11.jpg',
    organizer: 'Wine Society',
    ticketsSold: 60,
    totalTickets: 80,
    category: 'food',
  },
  {
    id: 12,
    title: 'Ballet: Swan Lake Performance',
    date: '2026-03-12T19:30:00',
    location: 'Kenya National Theatre, Nairobi',
    price: 3000,
    image: '/images/events/event-12.jpg',
    organizer: 'National Ballet',
    ticketsSold: 280,
    totalTickets: 400,
    category: 'arts',
  },
];

const Events = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [events, setEvents] = useState(allEvents);
  const [showFilters, setShowFilters] = useState(false);
  
  const searchQuery = searchParams.get('search') || '';
  const locationFilter = searchParams.get('location') || '';
  const categoryFilter = searchParams.get('category') || '';
  const priceFilter = searchParams.get('price') || '';
  const dateFilter = searchParams.get('date') || '';

  useEffect(() => {
    let filtered = allEvents;

    if (searchQuery) {
      filtered = filtered.filter(event =>
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.organizer.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (locationFilter) {
      filtered = filtered.filter(event =>
        event.location.toLowerCase().includes(locationFilter.toLowerCase())
      );
    }

    if (categoryFilter) {
      filtered = filtered.filter(event =>
        event.category === categoryFilter.toLowerCase()
      );
    }

    if (priceFilter) {
      if (priceFilter === 'free') {
        filtered = filtered.filter(event => event.price === 0);
      } else if (priceFilter === 'paid') {
        filtered = filtered.filter(event => event.price > 0);
      }
    }

    setEvents(filtered);
  }, [searchQuery, locationFilter, categoryFilter, priceFilter, dateFilter]);

  const updateFilter = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  const hasActiveFilters = searchQuery || locationFilter || categoryFilter || priceFilter || dateFilter;

  return (
    <div className="min-h-screen bg-[#F8F7FA]">
      {/* Header */}
      <div className="bg-white border-b border-[#E6E5E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl lg:text-3xl font-bold text-[#1E0A3C] mb-4">
            {searchQuery ? `Search results for "${searchQuery}"` : 'All Events'}
          </h1>
          
          {/* Search and Filter Bar */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 flex items-center bg-[#F8F7FA] border border-[#D2D2D6] rounded-lg px-4 py-3">
              <Search className="w-5 h-5 text-[#6F7287] mr-3" />
              <input
                type="text"
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => updateFilter('search', e.target.value)}
                className="flex-1 bg-transparent outline-none text-[#39364F]"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2"
            >
              <Filter className="w-4 h-4" />
              Filters
              {hasActiveFilters && (
                <span className="w-5 h-5 bg-[#F05537] text-white rounded-full text-xs flex items-center justify-center">
                  !
                </span>
              )}
            </Button>
          </div>

          {/* Active Filters */}
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2 mt-4">
              {searchQuery && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#F05537]/10 text-[#F05537] rounded-full text-sm">
                  Search: {searchQuery}
                  <button onClick={() => updateFilter('search', '')}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {locationFilter && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#F05537]/10 text-[#F05537] rounded-full text-sm">
                  <MapPin className="w-3 h-3" />
                  {locationFilter}
                  <button onClick={() => updateFilter('location', '')}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {categoryFilter && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#F05537]/10 text-[#F05537] rounded-full text-sm">
                  {categoryFilter}
                  <button onClick={() => updateFilter('category', '')}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              <button
                onClick={clearFilters}
                className="text-sm text-[#6F7287] hover:text-[#F05537] underline"
              >
                Clear all
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          {showFilters && (
            <div className="lg:w-64 flex-shrink-0">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-[#1E0A3C]">Filters</h3>
                  <button
                    onClick={() => setShowFilters(false)}
                    className="lg:hidden text-[#6F7287]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Category Filter */}
                <div className="mb-6">
                  <h4 className="text-sm font-medium text-[#39364F] mb-3">Category</h4>
                  <div className="space-y-2">
                    {CATEGORIES.map((cat) => (
                      <label key={cat.id} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="category"
                          checked={categoryFilter === cat.id}
                          onChange={() => updateFilter('category', cat.id)}
                          className="text-[#F05537] focus:ring-[#F05537]"
                        />
                        <span className="text-sm text-[#6F7287]">{cat.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Filter */}
                <div className="mb-6">
                  <h4 className="text-sm font-medium text-[#39364F] mb-3">Price</h4>
                  <div className="space-y-2">
                    {[
                      { value: '', label: 'All' },
                      { value: 'free', label: 'Free' },
                      { value: 'paid', label: 'Paid' },
                    ].map((option) => (
                      <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="price"
                          checked={priceFilter === option.value}
                          onChange={() => updateFilter('price', option.value)}
                          className="text-[#F05537] focus:ring-[#F05537]"
                        />
                        <span className="text-sm text-[#6F7287]">{option.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Date Filter */}
                <div>
                  <h4 className="text-sm font-medium text-[#39364F] mb-3">Date</h4>
                  <div className="space-y-2">
                    {[
                      { value: '', label: 'Any date' },
                      { value: 'today', label: 'Today' },
                      { value: 'tomorrow', label: 'Tomorrow' },
                      { value: 'weekend', label: 'This weekend' },
                      { value: 'week', label: 'This week' },
                    ].map((option) => (
                      <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="date"
                          checked={dateFilter === option.value}
                          onChange={() => updateFilter('date', option.value)}
                          className="text-[#F05537] focus:ring-[#F05537]"
                        />
                        <span className="text-sm text-[#6F7287]">{option.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Events Grid */}
          <div className="flex-1">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-[#6F7287]">
                Showing <span className="font-semibold text-[#39364F]">{events.length}</span> events
              </p>
            </div>

            {events.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {events.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-[#F8F7FA] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-[#A9A8B3]" />
                </div>
                <h3 className="text-lg font-semibold text-[#1E0A3C] mb-2">
                  No events found
                </h3>
                <p className="text-[#6F7287] mb-4">
                  Try adjusting your search or filters to find what you are looking for.
                </p>
                <Button onClick={clearFilters} variant="outline">
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Events;
