import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('https://athletichub-server.vercel.app/events') // Your backend events API endpoint
      .then(res => {
        setEvents(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch events:', err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading events...</p>;

  if (!events.length) return <p>No events found.</p>;

  return (
   <div className="max-w-6xl mx-auto px-4 py-6">
  <h1 className="text-3xl font-bold mb-8 text-center">Upcoming Events</h1>
  <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
    {events.map(event => (
      <div key={event._id} className="card bg-base-100 shadow-xl hover:shadow-2xl transition duration-300 border">
        <figure className="h-48 bg-gray-100 overflow-hidden">
          <img
            src={event.image || "https://via.placeholder.com/400x250?text=Event+Image"}
            alt={event.name}
            className="object-cover w-full h-full"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title text-primary">{event.name}</h2>
          <p className="text-sm text-gray-600">{event.description.slice(0, 100)}...</p>
          <div className="mt-2">
            <div className="badge badge-outline badge-primary mr-2">
              📅 {new Date(event.date).toLocaleDateString()}
            </div>
            <div className="badge badge-outline badge-secondary">
               {event.location}
            </div>
          </div>
          <div className="card-actions justify-end mt-4">
         
          <Link to={`/events/${event._id}`}>  <button className="btn btn-sm btn-outline btn-accent">View Details</button></Link>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>

  );
};

export default Events;
