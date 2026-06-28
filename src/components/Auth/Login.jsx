import React, { useState } from 'react';

const Login = ({handleLogin}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    handleLogin(email,password)
    setEmail("");
    setPassword("");

  };



  return (
    <div className="flex items-center justify-center w-screen h-screen bg-black">
      <div className="flex items-center justify-center p-15 border-2 border-emerald-600 rounded-2xl">
        
        <form onSubmit={submitHandler} className="flex flex-col w-72 space-y-4">
          
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-3 py-2 text-white bg-transparent border-2 border-emerald-600 rounded-full outline-none placeholder-gray-400 focus:ring-2 focus:ring-emerald-500"
            type="email"
            placeholder="Enter your email"
          />

          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="px-3 py-2 text-white bg-transparent border-2 border-emerald-600 rounded-full outline-none placeholder-gray-400 focus:ring-2 focus:ring-emerald-500"
            type="password"
            placeholder="Enter your password"
          />

          <button
            type="submit"
            className="active:scale-95 w-full px-3 py-2 font-semibold text-black transition duration-200 bg-emerald-500 rounded-full hover:bg-emerald-400"
          >
            Login
          </button>

        </form>
      </div>
    </div>
  );
};

export default Login;