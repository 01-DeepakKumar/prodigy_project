import React, { useContext, useState } from 'react';
import assets from '../assets/assets';
import { AuthContext } from '../../context/AuthContext';


const LoginPage = () => {
  const [currentState, setCurrentState] = useState("sign up");
  const [step, setStep] = useState(1); // Step 1 or 2 for sign up
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [bio, setBio] = useState("");
  const [agree, setAgree] = useState(false);

  const [isDataSubmitted,setIsDataSubmitted]=useState(false);

  const { login } = useContext(AuthContext);

  const resetForm = (mode) => {
    setCurrentState(mode);
    setStep(1);
    setFullName("");
    setEmail("");
    setPassword("");
    setBio("");
    setAgree(false);
  };

  const onSubmitHandler = (event) => {
    event.preventDefault();

    if (currentState === "sign up" && !isDataSubmitted) {
      setIsDataSubmitted(true);
      return;
    }

    // if (!agree) {
    //   alert("You must agree to the terms of use & privacy policy.");
    //   return;
    // }

    login(
      currentState === "sign up" ? "sign up" : "login",
      { fullName, email, password, bio }
    );
  };

  return (
    <div className="min-h-screen bg-cover bg-center flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col backdrop-blur-2xl">
      {/* Left logo */}
      <img src={assets.logo_big} alt="App logo" className="w-[min(30vw,250px)]" />

      {/* Right form */}
      <form
        onSubmit={onSubmitHandler}
        className="border-2 bg-white/80 text-black border-gray-500 p-6 flex flex-col gap-6 rounded-lg shadow-lg w-[min(90vw,350px)]"
      >
        <h2 className="font-medium text-2xl flex justify-between items-center">
          {currentState === "sign up" ? "Sign Up" : "Login"}
          {currentState === "sign up" && step === 2 && (
            <img
              onClick={() => setStep(1)}
              src={assets.arrow_icon}
              alt="Back arrow"
              className="w-5 cursor-pointer"
            />
          )}
        </h2>

        {/* Step 1 for sign up OR login */}
        {(currentState === "login" || step === 1) && (
          <>
            {currentState === "sign up" && (
              <input
                name="fullName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Full Name"
                required
              />
            )}
            <input
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              required
              className="p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              name="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              className="p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </>
        )}

        {/* Step 2 for sign up */}
        {currentState === "sign up" && step === 2 && (
          <textarea
            name="bio"
            rows={4}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Provide a short bio..."
            required
          ></textarea>
        )}

        <div className="flex items-center gap-2 text-sm text-gray-700">
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
            required
          />
          <p>Agree to the terms of use & privacy policy.</p>
        </div>

        <button
          type="submit"
          className="py-3 bg-gradient-to-r from-purple-400 to-violet-600 text-white rounded-md cursor-pointer"
        >
          {currentState === "sign up"
            ? step === 1
              ? "Next"
              : "Create Account"
            : "Login Now"}
        </button>

        <div className="flex flex-col gap-2">
          {currentState === "sign up" ? (
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <span
                onClick={() => resetForm("login")}
                className="font-medium text-violet-500 cursor-pointer"
              >
                Login here
              </span>
            </p>
          ) : (
            <p className="text-sm text-gray-600">
              Create an account{" "}
              <span
                onClick={() => resetForm("sign up")}
                className="font-medium text-violet-500 cursor-pointer"
              >
                Click here
              </span>
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default LoginPage;
