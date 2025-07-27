import { useEffect, useState } from "react";

import useAxiosSecure from "../../Hooks/useAxiosSecure";

import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router";
import UseAuth from "../../Hooks/UseAuth";

const ManageEvents = () => {
    const { user } = UseAuth();
    const axiosSecure = useAxiosSecure();
    const navigate = useNavigate();

    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user?.email) {
            axiosSecure.get(`/events?creator_email=${user.email}`)
                .then(res => {
                    setEvents(res.data);
                    setLoading(false);
                })
                .catch(err => {
                    console.error("Error fetching events:", err);
                    Swal.fire('Error', 'Failed to fetch events', 'error');
                    setLoading(false);
                });
        }
    }, [user, axiosSecure]);

    const handleDelete = (id) => {
        Swal.fire({
            title: 'Are you sure?',
            text: "This will permanently delete the event!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete it!',
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    const res = await axiosSecure.delete(`/events/${id}`);
                    if (res.data.success) {
                        Swal.fire('Deleted!', 'Event has been deleted.', 'success');
                        setEvents(events.filter(event => event._id !== id));
                    } else {
                        Swal.fire('Error', res.data.message || 'Failed to delete event', 'error');
                    }
                } catch (err) {
                    console.error('Delete error:', err);
                    Swal.fire('Error', 'Failed to delete event', 'error');
                }
            }
        });
    };

    const handleUpdate = (id) => {
        navigate(`/updateEvent/${id}`);
    };

    if (loading) return <div className="text-center py-20">Loading events...</div>;

    return (
        <div className="max-w-5xl mx-auto p-4">
            <h1 className="text-3xl font-bold mb-6">Manage Your Events</h1>

            {events.length === 0 ? (
                <p>No events created by you.</p>
            ) : (
                <table className="min-w-full border-collapse border border-gray-300">
                    <thead>
                        <tr>
                            <th className="border border-gray-300 px-4 py-2">Name</th>
                            <th className="border border-gray-300 px-4 py-2">Date</th>
                            <th className="border border-gray-300 px-4 py-2">Location</th>
                            <th className="border border-gray-300 px-4 py-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {events.map(event => (
                            <tr key={event._id}>
                                <td className="border border-gray-300 px-4 py-2">{event.name}</td>
                                <td className="border border-gray-300 px-4 py-2">{new Date(event.date).toLocaleDateString()}</td>
                                <td className="border border-gray-300 px-4 py-2">{event.location}</td>
                                <td className="border border-gray-300 px-4 py-2 space-x-2">
                                    <Link to={`/update-event/${event._id}`}>
                                        <button
                                            onClick={() => handleUpdate(event._id)}
                                            className="px-3 py-1 bg-yellow-400 hover:bg-yellow-500 rounded"
                                        >
                                            Update
                                        </button>
                                    </Link>
                                    <button
                                        onClick={() => handleDelete(event._id)}
                                        className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default ManageEvents;
