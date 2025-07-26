import { useEffect } from "react";

import { FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";
import axios from "axios";
import { Link } from "react-router";

const Home = () => {
  // const [events, setEvents] = useState([]);

  useEffect(() => {
    // Replace with your API later
    axios.get("/api/events") // For now, use dummy JSON or local data
      .then(res => {
        // setEvents(res.data);
      })
      .catch(err => {
        console.error("Error fetching events", err);
      });
  }, []);

  return (
    <div className="px-4 md:px-10">
      {/* Hero section */}
      <div className="hero min-h-[60vh] bg-base-200 rounded-xl mt-4 mb-8">
        <div className="hero-content text-center">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold">Welcome to AthleticHub</h1>
            <p className="py-6 text-lg">
              Discover and book the best athletic events near you!
            </p>
            <Link to="/events" className="btn btn-primary">Browse Events</Link>
          </div>
        </div>
      </div>

      {/* Featured Events */}
      <h2 className="text-3xl font-bold mb-4 text-center">Featured Events</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* {
          events.slice(0, 6).map(event => (
          
            
            <div key={event._id} className="card bg-base-100 shadow-xl">
              <figure><img src={event.image} alt={event.title} className="h-52 w-full object-cover" /></figure>
              <div className="card-body">
                <h2 className="card-title">{event.title}</h2>
                <p>{event.description.slice(0, 100)}...</p>
                <div className="flex items-center gap-2 text-sm mt-2">
                  <FaCalendarAlt /> {event.date}
                  <FaMapMarkerAlt className="ml-4" /> {event.location}
                </div>
                <div className="card-actions justify-end mt-4">
                  <Link to={`/events/${event._id}`} className="btn btn-outline btn-sm">View Details</Link>
                </div>
              </div>
            </div>
          ))
        } */}
      </div>
    </div>
  );
};

export default Home;
