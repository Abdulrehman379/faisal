"use client"
import React from 'react'

const Home: React.FC = () => {
  return (
    <div>
      <h2 className="text-4xl font-bold mb-4 text-center">Welcome to Our Website</h2>
      <p className="text-lg text-gray-700 mb-6 text-center">
        Is website par hum aapko technology ke bare mein tafseel se batayenge. 
        Har page par aik alag topic ki maloomat aur image hogi.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="p-4 bg-white rounded-lg shadow-md">
          <h3 className="text-2xl font-semibold mb-2">What is Technology?</h3>
          <p className="text-gray-700">
            Technology insanon ki zindagi asaan banane ka aik zariya hai. 
            Iske zariye hum communication, transport, health aur education mein nayi rahein daryaft karte hain. 
            Har din naye inventions aur ideas duniya ko behtareen banane mein madadgar hain.
          </p>
        </div>

        <img 
          src="ai.jpg" 
          alt="Technology"
          className="rounded-lg shadow-md object-cover"
        />
      </div>
    </div>
  )
}

export default Home
