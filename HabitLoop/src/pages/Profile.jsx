import React, { useState, useEffect } from 'react'

function Profile() {

  const [habits, setHabits] = useState(() => {
    const savedHabits = localStorage.getItem('habits')
    return savedHabits ? JSON.parse(savedHabits) : []
  })

  useEffect(() => {
    const updateHabits = () => {
      const savedHabits = localStorage.getItem('habits')
      setHabits(savedHabits ? JSON.parse(savedHabits) : [])
    }

    window.addEventListener('storage', updateHabits)

    return () => {
      window.removeEventListener('storage', updateHabits)
    }
  }, [])

  return (
    <div className='m-4'>

      {/* Profile details */}
      <div className='w-[93vw] h-60 flex flex-col justify-center items-center'>
        <div className='h-40 w-40 bg-violet-100 rounded-full flex justify-center items-center text-black font-bold'>
          <span>Profile</span>
        </div>

        <h1 className='font-bold mt-2 text-2xl'>Sarah Johnson</h1>
        <span className='font-light tracking-[2px]'>
          sarah.johnson@email.com
        </span>
      </div>

      {/* Statistics */}
      <div className='text-black flex justify-center items-center mt-10'>

        <div className='p-6 rounded-2xl bg-violet-100 mr-4'>
          <h1 className='font-bold text-5xl text-center'>
            {habits.length}
          </h1>
          <span className='text-xl'>Habits Created</span>
        </div>

        <div className='p-6 rounded-2xl bg-violet-100'>
          <h1 className='font-bold text-5xl text-center'>--</h1>
          <span className='text-xl'>Day Streak</span>
        </div>

      </div>

      {/* Settings */}
      <div className='text-black mt-8'>

        {['Notifications', 'Theme', 'Daily Reminder',
          'Help & Support', 'About HabitLoop'].map((item) => (
          <div
            key={item}
            className='rounded-2xl mb-4 p-5 bg-zinc-300'
          >
            <h1 className='font-bold'>{item}</h1>
          </div>
        ))}

      </div>

      {/* Logout */}
      <div className='mt-10 mb-25'>
        <div className='bg-red-400 rounded-2xl flex justify-center p-3 items-center font-bold'>
          Log Out
        </div>
      </div>

    </div>
  )
}

export default Profile