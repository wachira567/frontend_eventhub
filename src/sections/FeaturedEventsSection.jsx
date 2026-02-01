import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EventCard from '../components/events/EventCard';
import { Button } from '../components/ui/button';

// Mock events data
const mockEvents = [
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
  },
];

const filterTabs = ['All', 'For you', 'Today', 'This weekend'];

const FeaturedEventsSection = () => {
  const [activeTab, setActiveTab] = useState('All');
  const navigate = useNavigate();

  const filteredEvents = mockEvents.slice(0, 8);

  return (
    <section className="py-12 lg:py-16 bg-[#F8F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold text-[#1E0A3C] mb-2">
              Events in Nairobi
            </h2>
            <p className="text-[#6F7287]">Discover the best events happening near you</p>
          </div>
          
          {/* Filter Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeTab === tab
                    ? 'bg-[#F05537] text-white'
                    : 'bg-white text-[#39364F] hover:bg-[#E6E5E8]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        {/* See More Button */}
        <div className="mt-10 text-center">
          <Button
            onClick={() => navigate('/events')}
            variant="outline"
            className="border-[#F05537] text-[#F05537] hover:bg-[#F05537] hover:text-white px-8"
          >
            See All Events
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedEventsSection;
