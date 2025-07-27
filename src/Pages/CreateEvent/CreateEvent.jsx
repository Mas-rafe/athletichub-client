import { useForm } from "react-hook-form";

import Swal from "sweetalert2";


import useAxiosSecure from "../../Hooks/useAxiosSecure";
import UseAuth from "../../Hooks/UseAuth";


const CreateEvent = () => {
  const { user } = UseAuth();
  const axiosSecure = useAxiosSecure();
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = async (data) => {
    const eventData = {
      name: data.name,
      type: data.type,
      date: data.date,
      description: data.description,
      image: data.image,
      creator_email: user?.email,
      creator_name: user?.displayName,
      location:data.location
    };

    try {
      const res = await axiosSecure.post("/events", eventData);
      if (res.data.insertedId) {
        Swal.fire("Success", "Event Created!", "success");
        reset();
      }
    } catch (err) {
      Swal.fire("Error", "Something went wrong", err);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-base-100 rounded-xl shadow-xl mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">Create New Event</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4">
        <input {...register("name")} placeholder="Event Name" className="input input-bordered w-full" required />
        
        <select {...register("type")} className="select select-bordered w-full" required>
          <option disabled selected>Select Event Type</option>
          <option>Swimming</option>
          <option>Sprinting</option>
          <option>Long Jump</option>
          <option>High Jump</option>
          <option>Hurdle Race</option>
        </select>
        
        <input {...register("date")} type="date" className="input input-bordered w-full" required />
        
        <textarea {...register("description")} placeholder="Event Description" className="textarea textarea-bordered w-full" required></textarea>
        
        <input {...register("image")} placeholder="Event Image URL" className="input input-bordered w-full"  />
        <input {...register("location")} placeholder="Enter the location" className="input input-bordered w-full" required  />

        <button type="submit" className="btn btn-primary w-full mt-4">Create Event</button>
      </form>
    </div>
  );
};

export default CreateEvent;
