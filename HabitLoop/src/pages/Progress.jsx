
import React, { useState, useEffect } from 'react'

function Progress() {

    const [habits, setHabits] = useState(() => {
        const savedHabits = localStorage.getItem('habits')
        return savedHabits ? JSON.parse(savedHabits) : []
    })

    // Listen for changes made in another browser tab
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

    const completedCount = habits.filter(
        habit => habit.completed
    ).length

    const activeCount = habits.length - completedCount

    const progress = habits.length === 0
        ? 0
        : Math.round((completedCount / habits.length) * 100)

    return (
        <div className='m-4'>

            {/* Heading */}
            <div className='fixed top-4'>
                <h1 className='text-white font-bold text-2xl'>
                    Your Progress
                </h1>
                <span className='font-light'>
                    Keep going, you're doing great!
                </span>
            </div>

            {/* Statistics */}
            <div className='grid grid-cols-2 gap-3 mt-30 text-black'>

                <div className='p-6 rounded-2xl bg-amber-50 text-center'>
                    <h1 className='font-bold text-5xl'>
                        {completedCount}
                    </h1>
                    <span className='text-lg'>Completed</span>
                </div>

                <div className='p-6 rounded-2xl bg-amber-50 text-center'>
                    <h1 className='font-bold text-5xl'>
                        {activeCount}
                    </h1>
                    <span className='text-lg'>Remaining</span>
                </div>

            </div>

            {/* Overall Progress */}
            <div className='mt-8 rounded-2xl p-5 bg-zinc-200 text-black'>

                <div className='flex justify-between'>
                    <h1 className='font-bold'>Overall Progress</h1>
                    <span className='font-bold'>{progress}%</span>
                </div>

                <div className='w-full bg-white rounded-full h-3 mt-4'>
                    <div
                        className='bg-violet-500 h-3 rounded-full transition-all duration-300'
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>

                <p className='mt-3 text-sm'>
                    {completedCount} out of {habits.length} habits completed.
                </p>

            </div>

            {/* Habit Summary */}
            <div className='mt-5 rounded-2xl p-5 bg-zinc-200 text-black'>

                <h1 className='font-bold mb-4'>
                    Habit Summary
                </h1>

                {habits.length === 0 ? (

                    <p className='text-gray-500'>
                        No habits available. Add your first habit!
                    </p>

                ) : (

                    habits.map(habit => (

                        <div
                            key={habit.id}
                            className='flex justify-between items-center mb-4'
                        >
                            <span className={`font-medium ${
                                habit.completed ? 'line-through text-gray-400' : ''
                            }`}>
                                {habit.title}
                            </span>

                            <span className='text-sm font-semibold'>
                                {habit.completed ? 'Completed' : 'Active'}
                            </span>

                        </div>

                    ))

                )}

            </div>

        </div>
    )
}

export default Progress
