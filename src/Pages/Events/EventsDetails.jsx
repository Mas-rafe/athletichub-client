import { useEffect, useState } from "react";


import Swal from "sweetalert2";

import { useParams } from "react-router";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import UseAuth from "../../Hooks/UseAuth";

const EventDetails = () => {
  const { id } = useParams();
  const { user } = UseAuth();
  const axiosSecure = useAxiosSecure();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosSecure.get(`/events/${id}`)
      .then(res => {
        setEvent(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [axiosSecure, id]);

  const handleBookNow = async () => {
    if (!user) {
      return Swal.fire("You need to login first", "", "warning");
    }

    try {

      const existsRes = await axiosSecure.get(`/bookings/check?eventId=${event._id}&email=${user.email}`);
      if (existsRes.data.exists) {
        return Swal.fire("Already Booked", "You have already booked this event.", "info");
      }

      const { _id, name, description, date, location, organizer } = event;

      const bookingData = {
        event_id: _id,
        user_email: user.email,
        name,
        description,
        date,
        location,
        organizer,
      };


      const res = await axiosSecure.post("/bookings", bookingData);
      if (res.data.insertedId) {
        Swal.fire("Success", "Event booked successfully!", "success");
      }
    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Something went wrong", "error");
    }
  };


  if (loading) return <div className="text-center py-20">Loading...</div>;

  if (!event) return <div className="text-center py-20">Event not found.</div>;

  return (
    <div className="max-w-3xl mx-auto p-4 border rounded shadow my-6">
      <h1 className="text-3xl font-bold mb-4"><strong>Event: </strong>{event.name}</h1>
      <p className="mb-2"><strong>Description:</strong> {event.description}</p>
      <p className="mb-2"><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
      <p className="mb-2"><strong>Location:</strong> {event.location}</p>
      <p className="mb-2"><strong>Organizer:</strong> {event.organizer || "Not specified"}</p>

      {user && (
        <div className="mt-4 p-4 bg-gray-100 rounded">
          <p><strong>Participant Name:</strong> {user.displayName}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>
      )}

      <button
        onClick={handleBookNow}
        className="mt-6 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded shadow"
      >
        Book Now
      </button>
    </div>
  );
};

export default EventDetails;
