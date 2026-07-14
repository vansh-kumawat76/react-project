import axios from "axios";
import React, { useEffect, useState } from "react";

const About = () => {
  const [user, setUser] = useState([]);
  const[search,setSearch] = useState("");
  useEffect(() => {
    async function getData() {
      const res = await axios.get("https://dummyjson.com/users");
      setUser(res.data.users);
    }
    getData();
  }, []);

  const searching = user.filter((item)=>item.firstName.toLowerCase().includes(search.toLowerCase()));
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
      <div className="relative z-10 text-white py-12 px-6">
        <h1 className="text-5xl font-bold mt-15 text-center mb-14 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
          About User's
        </h1>

        <input type="text" placeholder="Serach User's" 
        className="w-full max-w-md mx-auto text-center block mb-10 px-5 py-3 rounded-xl bg-white/20 backdrop-blur-md border border-cyan-400 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-300 shadow-lg"
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {searching.map((val) => (
            <div
              key={val.id}
              className="group rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-6 shadow-xl transition-all duration-500 hover:-translate-y-3 hover:bg-white/20 hover:shadow-cyan-500/30"
            >
              <div className="flex flex-col items-center">
                <img
                  src={val.image}
                  alt={val.firstName}
                  className="w-28 h-28 rounded-full object-cover border-4 border-cyan-300 transition duration-500 group-hover:scale-110"
                />

                <h2 className="mt-5 text-2xl font-bold">
                  {val.firstName} {val.lastName}
                </h2>

                <p className="text-gray-300 text-sm">
                  {val.maidenName}
                </p>

                <div className="mt-5 w-full space-y-3 text-sm">
                  <div className="flex justify-between border-b border-white/20 pb-2">
                    <span className="text-gray-300">Age</span>
                    <span>{val.age}</span>
                  </div>

                  <div className="flex justify-between border-b border-white/20 pb-2">
                    <span className="text-gray-300">Gender</span>
                    <span>{val.gender}</span>
                  </div>

                  <div className="flex justify-between border-b border-white/20 pb-2">
                    <span className="text-gray-300">Email</span>
                    <span className="truncate ml-2">
                      {val.email}
                    </span>
                  </div>
                </div>

                <button className="mt-6 w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition font-semibold">
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;