"use client"
import React from 'react'

const About: React.FC = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-4 text-center">About Next.js</h2>
      <p className="text-lg text-gray-700 mb-6 text-center">
        Next.js aik React framework hai jo modern web apps ko fast aur scalable banata hai. 
        Ye server-side rendering aur static site generation dono ko support karta hai.
      </p>

      <div className="p-4 bg-white rounded-lg shadow-md mb-6">
        <h3 className="text-xl font-semibold mb-2">Features of Next.js</h3>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>Server Side Rendering (SSR)</li>
          <li>Static Site Generation (SSG)</li>
          <li>API Routes for backend</li>
          <li>File-based routing</li>
          <li>Image Optimization</li>
        </ul>
      </div>

      {/* images side by side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <img 
          src="nextjs.jpg" 
          alt="Next.js Feature 1"
          className="rounded-lg shadow-md object-cover w-full h-64"
        />
        <img 
          src="nextjs2.jpg" 
          alt="Next.js Feature 2"
          className="rounded-lg shadow-md object-cover w-full h-64"
        />
      </div>
    </div>
  )
}

export default About
