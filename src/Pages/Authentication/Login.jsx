import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router';


import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
import Swal from 'sweetalert2';
// import {  sendPasswordResetEmail } from 'firebase/auth';


import UseAuth from '../../Hooks/UseAuth';







const Login = () => {
   
  const { signIn } = UseAuth();
  const { register, handleSubmit, formState: { errors }, getValues } = useForm();
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from || '/';
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = data => {
    signIn(data.email, data.password)
      .then(result => {
        console.log(result);
        
        Swal.fire({
          icon: 'success',
          title: 'Login Successful!',
          text: 'Welcome back!',
          timer: 1500,
          showConfirmButton: false
        });
        navigate(from);
      })
      .catch(error => {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: error.message || 'Login failed!'
        });
      });
  };

  const handleResetPassword = () => {
    const email = getValues("email");
    if (!email) {
      Swal.fire({
        icon: 'warning',
        title: 'Enter your email first',
        text: 'We need your email to send reset instructions'
      });
      return;
    }

    // sendPasswordResetEmail(auth, email)
    //   .then(() => {
    //     Swal.fire({
    //       icon: 'success',
    //       title: 'Password Reset Email Sent',
    //       text: 'Check your inbox or spam folder.'
    //     });
    //   })
    //   .catch(error => {
    //     Swal.fire({
    //       icon: 'error',
    //       title: 'Error',
    //       text: error.message
    //     });
    //   });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-base-200 p-4">
      <div className="card w-full max-w-sm shadow-lg bg-base-100">
        <div className="card-body">
          <h1 className="text-3xl font-bold text-center text-primary">Please Log In</h1>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Email Field */}
            <label className="label">Email</label>
            <div className="relative">
              <input
                type="email"
                {...register('email', { required: true })}
                placeholder="Email"
                className="input input-bordered w-full pr-10"
              />
              <FaEnvelope className="absolute right-3 top-3 text-gray-400" />
            </div>
            {errors.email && <p className="text-red-500 text-sm">Email is required</p>}

            {/* Password Field */}
            <label className="label">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                {...register('password', { required: true, minLength: 6 })}
                placeholder="Password"
                className="input input-bordered w-full pr-10"
              />
              <div
                className="absolute right-3 top-3 text-gray-400 cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </div>
            </div>
            {errors.password?.type === 'required' && (
              <p className="text-red-500 text-sm">Password is required</p>
            )}
            {errors.password?.type === 'minLength' && (
              <p className="text-red-500 text-sm">Password must be at least 6 characters</p>
            )}

            {/* Forgot Password */}
            <div className="text-right text-sm">
              <button type="button" className="link link-hover text-blue-500" onClick={handleResetPassword}>
                Forgot password?
              </button>
            </div>

            {/* Submit Button */}
            <button className="btn btn-primary w-full mt-2">Login</button>
          </form>

          {/* Register Link */}
          <p className="text-sm text-center mt-4">
            New here?
            <Link to="/register" className="text-green-600 font-bold ml-1">
              Register
            </Link>
          </p>

          {/* Social Login
          <div className="mt-4">
            <SocialLogin />
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default Login;
