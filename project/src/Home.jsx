import React from "react";

const Home = () => {
  return (
    <div
      className="relative min-h-screen bg-cover bg-center bg-no-repeat bg-fixed"
      style={{
        backgroundImage: "url('/background.png')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-white">
            Welcome
          </h1>

          <p className="mt-5 text-xl text-gray-300">
            You are welcome to my page
          </p>

          <button className="mt-8 px-8 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition">
            Explore
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;