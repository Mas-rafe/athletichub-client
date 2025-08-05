import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import useAxiosSecure from "../../Hooks/useAxiosSecure";

const UpdateEvent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { register, handleSubmit, reset } = useForm();
  const axiosSecure = useAxiosSecure();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosSecure.get(`/events/${id}`)
      .then(res => {
        reset(res.data); // Prefill the form
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch event:", err);
        setLoading(false);
      });
  }, [id, reset, axiosSecure]);

  const onSubmit = async (data) => {
    //  remove _id before sending
    delete data._id;

    try {
      const res = await axiosSecure.put(`/events/${id}`, data);
      if (res.data?.success) {
        navigate("/manage-events");
      } else {
        console.warn("No update occurred");
      }
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-base-100 rounded-xl shadow-xl mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">Update Event</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4">
        <input {...register("name")} placeholder="Event Name" className="input input-bordered w-full" required />

        <select {...register("type")} className="select select-bordered w-full" required>
          <option disabled value="">Select Event Type</option>
          <option>Swimming</option>
          <option>Sprinting</option>
          <option>Long Jump</option>
          <option>High Jump</option>
          <option>Hurdle Race</option>
        </select>

        <input {...register("date")} type="date" className="input input-bordered w-full" required />

        <textarea {...register("description")} placeholder="Event Description" className="textarea textarea-bordered w-full" required></textarea>

        <input {...register("image")} placeholder="Event Image URL" className="input input-bordered w-full" />
        <input {...register("location")} placeholder="Enter the location" className="input input-bordered w-full" required />

        <button type="submit" className="btn btn-primary w-full mt-4">Update Event</button>
      </form>
    </div>
  );
};

export default UpdateEvent;
