
import React from 'react'
import { Link, useLocation } from 'react-router-dom'

function Navbar() {

  const location = useLocation()

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Habits', path: '/Habits' },
    { name: 'Progress', path: '/Progress' },
    { name: 'Profile', path: '/Profile' }
  ]

  return (
    <nav className='fixed bottom-4 left-1/2 -translate-x-1/2 z-50
                    w-[calc(100%-2rem)] max-w-md
                    rounded-2xl bg-zinc-300/40 backdrop-blur-md
                    shadow-lg p-3'>

      <div className='flex justify-around items-center font-bold'>

        {navItems.map((item) => {
          const isActive = location.pathname === item.path

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`px-3 py-2 rounded-xl transition-all duration-200
                ${isActive
                  ? 'bg-violet-500 text-white'
                  : 'text-black hover:bg-white/40'
                }`}
            >
              {item.name}
            </Link>
          )
        })}

      </div>
    </nav>
  )
}

export default Navbar
