import  { useState } from 'react';
import { useForm } from 'react-hook-form';
import Swal from 'sweetalert2';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import UseAuth from '../../Hooks/UseAuth';
import saveUserToDB from '../../Api/saveUserToDb';
import { Link } from 'react-router';




const Register = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { createUser, updateUserProfile } = UseAuth();
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (data) => {
    try {
      const result = await createUser(data.email, data.password);
      
      
      const userProfile = {
        displayName: data.name,
        photoURL: data.photoURL
      };

      await updateUserProfile(userProfile);

      //  Save to DB
      await saveUserToDB({
        name: data.name,
        email: data.email,
        photoURL: data.photoURL,
        role: 'user'
      });

      Swal.fire('Success', 'Registration complete!', 'success');
    } catch (error) {
      console.error('Registration error:', error);
      Swal.fire('Error', error.message || 'Something went wrong', 'error');
    }
  };

  return (
    <div className="card bg-base-100 w-full max-w-sm mx-auto shadow-xl">
      <div className="card-body">
        <h1 className="text-2xl font-bold text-center">Create an Account</h1>

        <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
          {/* Name */}
          <div className="form-control">
            <label className="label">Your Name</label>
            <input
              type="text"
              {...register('name', { required: true })}
              className="input input-bordered"
              placeholder="Your Name"
            />
            {errors.name && <p className="text-red-500 text-sm">Name is required</p>}
          </div>

          {/* Profile Picture URL */}
          <div className="form-control mt-2">
            <label className="label">Profile Picture URL</label>
            <input
              type="text"
              {...register('photoURL', { required: true })}
              className="input input-bordered"
              placeholder="https://example.com/photo.jpg"
            />
            {errors.photoURL && <p className="text-red-500 text-sm">Photo URL is required</p>}
          </div>

          {/* Email */}
          <div className="form-control mt-2">
            <label className="label">Email</label>
            <input
              type="email"
              {...register('email', { required: true })}
              className="input input-bordered"
              placeholder="Email"
            />
            {errors.email && <p className="text-red-500 text-sm">Email is required</p>}
          </div>

          {/* Password */}
          <div className="form-control mt-2 relative">
            <label className="label">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              {...register('password', { required: true, minLength: 6 })}
              className="input input-bordered pr-10"
              placeholder="Password"
            />
            <div
              className="absolute right-3 top-11 text-gray-400 cursor-pointer"
              onClick={() => setShowPassword(!showPassword)}
              title={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </div>
            {errors.password?.type === 'required' && (
              <p className="text-red-500 text-sm">Password is required</p>
            )}
            {errors.password?.type === 'minLength' && (
              <p className="text-red-500 text-sm">Password must be at least 6 characters</p>
            )}
          </div>

          <button type="submit" className="btn btn-primary mt-4 w-full">Register</button>
        </form>

        <p className="text-sm mt-3 text-center">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 font-medium hover:underline">Login</Link>
        </p>

        <div className="divider">OR</div>

        {/* <SocialLogin /> */}
      </div>
    </div>
  );
};

export default Register;
