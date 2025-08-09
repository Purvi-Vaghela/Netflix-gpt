import React, { useState } from "react";
import Header from "./Header";
const Login = () => {
  const [signUp, setSignUp] = useState(true);

  const toggleSignUp = () => {
    setSignUp(!signUp);
  };

  return (
    <div>
      <Header />

      <div className="absolute">
        <img
          src="https://assets.nflxext.com/ffe/siteui/vlv3/258d0f77-2241-4282-b613-8354a7675d1a/web/IN-en-20250721-TRIFECTA-perspective_cadc8408-df6e-4313-a05d-daa9dcac139f_large.jpg"
          alt="image"
        />
      </div>

      <form className="w-3/12 absolute p-12 bg-black/80 my-40 mx-auto right-0 left-0 rounded-lg text-white">
        <h1 className="font-bold text-3xl py-4 ">
          {signUp ? "Sign In" : "Sign Up"}
        </h1>
        {!signUp && (
          <input
            type="text"
            placeholder="Full Name"
            className="p-4 my-4 bg-gray-600  w-full"
          />
        )}
        <input
          type="text"
          placeholder="Email Address"
          className="p-4 my-4 bg-gray-600   w-full"
        />
        <input
          type="password"
          placeholder="Password"
          className="p-4 my-4  bg-gray-600 w-full"
        />
        <button className="p-4 my-6 bg-red-700 w-full rounded-lg">
          {signUp ? "Sign In" : "Sign Up"}
        </button>
        <p className="py-4 cursor-pointer" onClick={toggleSignUp}>
          {signUp ? "New to Netflix? Sign Up Now" : "Already registered? Sign In"}
        </p>
      </form>
    </div>
  );
};

export default Login;
