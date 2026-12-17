
import React, { useState, useEffect } from 'react'

function Habits() {

    // Fetch habits from LocalStorage
    const [habits, setHabits] = useState(() => {
        const savedHabits = localStorage.getItem('habits')
        return savedHabits ? JSON.parse(savedHabits) : []
    })

    const [filter, setFilter] = useState('All')

    // Save changes
    useEffect(() => {
    const updateHabits = () => {
        const savedHabits = localStorage.getItem('habits')
        setHabits(savedHabits ? JSON.parse(savedHabits) : [])
    }

    window.addEventListener('storage', updateHabits)
    window.addEventListener('habitsUpdated', updateHabits)

    return () => {
        window.removeEventListener('storage', updateHabits)
        window.removeEventListener('habitsUpdated', updateHabits)
    }
}, [])


    // Toggle completion
   const toggleHabit = (id) => {
    const updatedHabits = habits.map(habit =>
        habit.id === id
            ? { ...habit, completed: !habit.completed }
            : habit
    )

    setHabits(updatedHabits)

    localStorage.setItem('habits', JSON.stringify(updatedHabits))

    window.dispatchEvent(new Event('habitsUpdated'))
}
    // Filter habits
    const filteredHabits = habits.filter(habit => {
        if (filter === 'Active') return !habit.completed
        if (filter === 'Completed') return habit.completed
        return true
    })

    return (
        <div className='m-4'>

            <div className='mb-10 fixed top-4'>
                <h1 className='font-bold text-2xl'>My Habits</h1>
                <span className='font-light'>
                    Consistency is everything.
                </span>
            </div>

            {/* Filters */}
            <div className='flex mt-30 mb-10 gap-2'>

                {['All', 'Active', 'Completed'].map(item => (
                    <button
                        key={item}
                        onClick={() => setFilter(item)}
                        className={`rounded-4xl p-5 px-8 font-bold text-black ${
                            filter === item
                                ? 'bg-violet-400'
                                : 'bg-violet-100 hover:bg-violet-300'
                        }`}
                    >
                        {item}
                    </button>
                ))}

            </div>

            {/* Habit List */}
            <div className='mt-10 mb-35 text-black'>

                {filteredHabits.length === 0 ? (
                    <p className='text-gray-400'>
                        No habits found.
                    </p>
                ) : (

                    filteredHabits.map(habit => (
                        <div
                            key={habit.id}
                            onClick={() => toggleHabit(habit.id)}
                            className={`bg-zinc-200 rounded-2xl mb-5 p-6 px-10 cursor-pointer ${
                                habit.completed
                                    ? 'line-through opacity-50'
                                    : ''
                            }`}
                        >
                            <h1 className='font-bold'>
                                {habit.title}
                            </h1>

                            <span className='font-light text-sm'>
                                {habit.completed
                                    ? 'Completed'
                                    : 'Active'}
                            </span>
                        </div>
                    ))

                )}

            </div>

        </div>
    )
}

export default Habits
