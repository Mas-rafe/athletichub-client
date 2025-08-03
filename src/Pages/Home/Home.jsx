import { useEffect, useState } from "react";
import { FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";
import axios from "axios";
import { Link } from "react-router";


const Home = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    axios.get("https://athletichub-server.vercel.app/events") // ← replace with actual API
      .then(res => {
        const sorted = res.data.sort((a, b) => new Date(a.date) - new Date(b.date));
        setEvents(sorted.slice(0, 6));
      })
      .catch(err => {
        console.error("Error fetching events", err);
      });
  }, []);

  return (
    <div className="px-4 md:px-10">
      {/* Banner Carousel */}
      <div className="mt-4 mb-8 rounded-xl overflow-hidden">
        <div className="carousel w-full h-[300px] md:h-[400px]">
          <div id="slide1" className="carousel-item relative w-full">
            <img src="https://i.ibb.co/k9Yk81R/sports1.jpg" className="w-full object-cover" />
            <div className="absolute bottom-0 bg-black bg-opacity-50 text-white p-4 w-full text-center">
              <h2 className="text-2xl md:text-4xl font-bold">Summer Marathon 2025</h2>
              <p>Join the biggest run of the year!</p>
            </div>
            <a href="#slide3" className="absolute left-2 top-1/2 transform -translate-y-1/2 btn btn-circle">❮</a>
            <a href="#slide2" className="absolute right-2 top-1/2 transform -translate-y-1/2 btn btn-circle">❯</a>
          </div>

          <div id="slide2" className="carousel-item relative w-full">
            <img src="https://i.ibb.co/wKHFm9m/sports2.jpg" className="w-full object-cover" />
            <div className="absolute bottom-0 bg-black bg-opacity-50 text-white p-4 w-full text-center">
              <h2 className="text-2xl md:text-4xl font-bold">Youth Football Championship</h2>
              <p>Register your team now!</p>
            </div>
            <a href="#slide1" className="absolute left-2 top-1/2 transform -translate-y-1/2 btn btn-circle">❮</a>
            <a href="#slide3" className="absolute right-2 top-1/2 transform -translate-y-1/2 btn btn-circle">❯</a>
          </div>

          <div id="slide3" className="carousel-item relative w-full">
            <img src="https://i.ibb.co/8NV2ZD1/sports3.jpg" className="w-full object-cover" />
            <div className="absolute bottom-0 bg-black bg-opacity-50 text-white p-4 w-full text-center">
              <h2 className="text-2xl md:text-4xl font-bold">Open Badminton Tournament</h2>
              <p>Book your spot today!</p>
            </div>
            <a href="#slide2" className="absolute left-2 top-1/2 transform -translate-y-1/2 btn btn-circle">❮</a>
            <a href="#slide1" className="absolute right-2 top-1/2 transform -translate-y-1/2 btn btn-circle">❯</a>
          </div>
        </div>
      </div>

      {/* Featured Events */}
      <div className="mb-10">
        <h2 className="text-3xl font-bold mb-4 text-center">Featured Events</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {
            events.map(event => (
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
          }
        </div>
        <div className="text-center mt-6">
          <Link to="/events" className="btn btn-primary">See All Events</Link>
        </div>
      </div>

      {/* Extra Section 1: Popular Sports */}
      <div className="bg-base-200 p-8 rounded-xl mb-10">
        <h2 className="text-2xl font-bold mb-4 text-center">Popular Sports</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="bg-white p-4 rounded shadow hover:bg-primary hover:text-white transition">Football</div>
          <div className="bg-white p-4 rounded shadow hover:bg-primary hover:text-white transition">Cricket</div>
          <div className="bg-white p-4 rounded shadow hover:bg-primary hover:text-white transition">Athletics</div>
          <div className="bg-white p-4 rounded shadow hover:bg-primary hover:text-white transition">Badminton</div>
        </div>
      </div>

      {/* Extra Section 2: Testimonials */}
      <div className="bg-base-100 p-8 rounded-xl">
        <h2 className="text-2xl font-bold mb-6 text-center">What Participants Say</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-4 border-l-4 border-primary bg-base-200 rounded">
            <p>“AthleticHub made it so easy to find and book events. The platform is smooth and efficient!”</p>
            <span className="block mt-2 font-semibold">– Rahim Uddin</span>
          </div>
          <div className="p-4 border-l-4 border-primary bg-base-200 rounded">
            <p>“I loved how all event info was in one place. Can’t wait for the next football tournament!”</p>
            <span className="block mt-2 font-semibold">– Sumi Akter</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
