import React from 'react'
import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'

const HomePage = () => {

    const [value, setValue] = useState()

    const navigate = useNavigate();

    const handleJoinRoom = useCallback(()=>{
        navigate(`/room/${value}`)
    },[navigate, value])

  return (
     <div
      className="min-h-screen flex items-center justify-center px-4 bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2000')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

      {/* Card */}
      <div className="relative z-10 w-full max-w-md">
        <div className="rounded-3xl border border-white/10 bg-white/10 backdrop-blur-xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-indigo-600 flex items-center justify-center">
              📹
            </div>

            <h1 className="text-3xl font-bold text-white">
              Join a Meeting
            </h1>

            <p className="text-slate-300 mt-2">
              Connect with your team from anywhere
            </p>
          </div>

          <div className="space-y-4">
            <input
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Enter Meeting ID"
              className="w-full px-5 py-4 rounded-xl bg-black/30 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <button onClick={handleJoinRoom} className="w-full py-4 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-500 transition-all duration-300">
              Join Video Call
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage
