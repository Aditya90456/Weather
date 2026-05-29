import React, { useState } from 'react'
import axios from 'axios'

function App() {
  const [Res, setRes] = useState(null)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const otherCities = [
    {
      city: 'New York',
      temp: '18',
      description: 'Cloudy'
    },
    {
      city: 'London',
      temp: '12',
      description: 'Rainy'
    },
    {
      city: 'Tokyo',
      temp: '24',
      description: 'Sunny'
    }
  ]

  const fhh = async () => {
    if (!input) return

    setLoading(true)

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=e3dabf1fba8a12b35b5c86bb67934458`
      )

      const data = response.data

      const weatherData = {
        city: data.name,
        temp: (data.main.temp - 273.15).toFixed(1),
        description: data.weather[0].description,
      }

      setRes(weatherData)
    } catch (error) {
      console.error('Error fetching weather data:', error)
      alert('City not found')
    }

    setLoading(false)
  }

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-zinc-900 via-slate-800 to-black flex flex-col items-center py-10 px-4">

      <h1 className="text-5xl font-bold text-white mb-8">
        Weather App
      </h1>

      {/* Search Box */}
      <div className="flex w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl">

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter city name..."
          className="flex-1 p-4 text-lg bg-white outline-none"
        />

        <button
          onClick={fhh}
          className="bg-blue-600 hover:bg-blue-700 transition-all duration-300 text-white px-8 font-semibold"
        >
          Search
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <p className="text-white mt-6 text-lg animate-pulse">
          Loading...
        </p>
      )}

      {/* Main Weather Card */}
      {Res && (
        <div className="mt-10 w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 text-white shadow-2xl hover:scale-105 transition-all duration-300">

          <h2 className="text-4xl font-bold mb-4">
            {Res.city}
          </h2>

          <p className="text-5xl font-bold mb-4">
            {Res.temp}°C
          </p>

          <p className="text-xl capitalize text-zinc-200">
            {Res.description}
          </p>
        </div>
      )}

      {/* Other Cities */}
      <div className="mt-12 w-full max-w-6xl">

        <h2 className="text-3xl font-bold text-white mb-6">
          Other Cities
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {otherCities.map((city, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-white shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold mb-2">
                {city.city}
              </h3>

              <p className="text-4xl font-bold mb-2">
                {city.temp}°C
              </p>

              <p className="text-zinc-300">
                {city.description}
              </p>
            </div>
          ))}

        </div>
      </div>
    </div>
  )
}

export default App