import { useEffect, useState } from "react";
import { FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";
import axios from "axios";
import { Link } from "react-router";

import bnr1 from '../../assets/banner/bnr1.jpg';
import bnr2 from '../../assets/banner/bnr2.jpg';
import bnr3 from '../../assets/banner/bnr3.jpg';
import { Carousel } from "react-responsive-carousel";


const Home = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    axios.get("https://athletichub-server.vercel.app/events")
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
      <Carousel
        autoPlay
        infiniteLoop
        interval={3000}
        transitionTime={800}
        showThumbs={false}
        showStatus={false}
        stopOnHover
        className="mb-10 rounded-xl overflow-hidden"
      >
        <div>
          <img src={bnr1} alt="Summer Marathon" className="h-[300px] md:h-[400px] w-full object-cover" />
          <div className="legend bg-black bg-opacity-50 text-white p-4 text-center">
            <h2 className="text-xl md:text-3xl font-bold">Summer Marathon 2025</h2>
            <p>Join the biggest run of the year!</p>
          </div>
        </div>
        <div>
          <img src={bnr2} alt="Football Championship" className="h-[300px] md:h-[400px] w-full object-cover" />
          <div className="legend bg-black bg-opacity-50 text-white p-4 text-center">
            <h2 className="text-xl md:text-3xl font-bold">Youth Football Championship</h2>
            <p>Register your team now!</p>
          </div>
        </div>
        <div>
          <img src={bnr3} alt="Badminton Tournament" className="h-[300px] md:h-[400px] w-full object-cover" />
          <div className="legend bg-black bg-opacity-50 text-white p-4 text-center">
            <h2 className="text-xl md:text-3xl font-bold">Open Badminton Tournament</h2>
            <p>Book your spot today!</p>
          </div>
        </div>
      </Carousel>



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
