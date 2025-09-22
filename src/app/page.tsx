"use client";
import React from "react";

const HomePage = () => {
  return (
    <main className="min-h-screen flex items-center justify-center bg-green-600 px-10">
      {/* Left Side - Picture */}
      <div className="w-1/2 flex justify-center">
        <div className="w-80 h-80 border rounded-lg overflow-hidden shadow-md">
          <img
            src="an.jpg"
            alt="Simple"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Right Side - Text */}
      <div className="w-1/2 flex flex-col items-start justify-center pl-10">
        <h1 className="text-5xl font-bold mb-4">Welcome</h1>
        <p className="text-lg text-gray-600">This is my simple page</p>
      </div>
    </main>
  );
};

export default HomePage;
