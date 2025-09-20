"use client"
import React from 'react'

const Contact: React.FC = () => {
  return (
    <div className="text-center">
          <img 
        src="hero.jpg" 
        alt="Contact"
        className="mx-auto mt-6 w-40 h-40 rounded-full object-cover shadow-lg"
      />
      <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
      <p className="text-gray-700 mb-6">Neeche diye gaye email aur phone number se rabta karein:</p>

      <div className="space-y-3 mb-6">
        <a 
          href="abdulrehmanbhatti976@gmail.com.com"
          className="block text-blue-600 font-semibold hover:underline"
        >
          📧 abdulrehmanbhatti976@gmail.com.com
        </a>

        <a 
          href="tel:+923458229007"
          className="block text-blue-600 font-semibold hover:underline"
        >
          📞 +92 345 8229007
        </a>
      </div>

      <form className="bg-white p-6 rounded-lg shadow-md max-w-md mx-auto space-y-4">
        <div>
          <label className="block text-left font-semibold mb-1">Name</label>
          <input type="text" className="w-full border rounded-lg p-2" placeholder="Apna naam likhein" />
        </div>
        <div>
          <label className="block text-left font-semibold mb-1">Email</label>
          <input type="email" className="w-full border rounded-lg p-2" placeholder="Apna email likhein" />
        </div>
        <div>
          <label className="block text-left font-semibold mb-1">Message</label>
          <textarea className="w-full border rounded-lg p-2" rows={4} placeholder="Apna paigham likhein"></textarea>
        </div>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          Send Message
        </button>
      </form>
    </div>
  )
}

export default Contact
