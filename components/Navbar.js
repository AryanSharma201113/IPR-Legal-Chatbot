import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <div className="flex justify-between items-center p-4  text-white">
      <h1 className="text-xl font-bold">IPR Chatbot</h1>
      <nav>
        <ul className="flex space-x-4">
          <li><Link href="/" className="hover:underline">Home</Link></li>
          <li><Link href="/chatai" className="hover:underline">Chat</Link></li>
          <li><Link href="/about" className="hover:underline">About</Link></li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
