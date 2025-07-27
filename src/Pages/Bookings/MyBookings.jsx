import { useEffect, useState } from "react";

import Swal from "sweetalert2";
import useAuth from "../../Hooks/UseAuth";
import useAxiosSecure from "../../Hooks/useAxiosSecure";

const MyBookings = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.email) {
      axiosSecure
        .get(`/bookings?email=${user.email}`)
        .then((res) => {
          setBookings(res.data);
          setLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching bookings:", error);
          setLoading(false);
        });
    }
  }, [user, axiosSecure]);

  const handleCancel = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "Do you want to cancel this booking?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, cancel it!",
    });

    if (confirm.isConfirmed) {
      try {
        const res = await axiosSecure.delete(`/bookings/${id}`);
        if (res.data.success) {
          Swal.fire("Cancelled!", "Your booking has been cancelled.", "success");
          // remove from UI
          setBookings((prev) => prev.filter((b) => b._id !== id));
        } else {
          Swal.fire("Failed", res.data.message || "Booking not found", "error");
        }
      } catch (error) {
        console.error("Cancel error:", error);
        Swal.fire("Error", "Failed to cancel booking", "error");
      }
    }
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!bookings.length) return <p className="text-center mt-10">No bookings found.</p>;

  return (
    <div className="max-w-3xl mx-auto mt-10 space-y-4">
      {bookings.map((b) => (
        <div key={b._id} className="bg-white shadow rounded p-4 flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold">{b.name}</h3>
            <p>Date: {b.date}</p>
            <p>Location: {b.location}</p>
          </div>
          <button
            onClick={() => handleCancel(b._id)}
            className="btn btn-sm btn-error text-white"
          >
            Cancel
          </button>
        </div>
      ))}
    </div>
  );
};

export default MyBookings;
