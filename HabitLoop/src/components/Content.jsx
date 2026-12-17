
import { useState, useEffect } from 'react'
import Addpage from './Addpage'

function Content() {

    const [showModel, setShowModel] = useState(false)
    const [editingHabit, setEditingHabit] = useState(null)

    // Load habits from LocalStorage
    const [habits, setHabits] = useState(() => {
        const savedHabits = localStorage.getItem('habits')
        return savedHabits ? JSON.parse(savedHabits) : []
    })

    // Save habits whenever they change
    useEffect(() => {
        localStorage.setItem('habits', JSON.stringify(habits))
         window.dispatchEvent(new Event('habitsUpdated'))
    }, [habits])

    // Open Add modal
    const openAddModal = () => {
        setEditingHabit(null)
        setShowModel(true)
    }

    // Add new habit
    const addHabit = (habitName) => {
        const newHabit = {
            id: Date.now(),
            title: habitName,
            completed: false
        }

        setHabits(prev => [...prev, newHabit])
        setShowModel(false)
    }

    // Open Edit modal
    const editHabit = (habit) => {
        setEditingHabit(habit)
        setShowModel(true)
    }

    // Update existing habit
    const updateHabit = (habitName) => {
        setHabits(prev =>
            prev.map(habit =>
                habit.id === editingHabit.id
                    ? { ...habit, title: habitName }
                    : habit
            )
        )

        setShowModel(false)
        setEditingHabit(null)
    }

    // Delete habit
    const deleteHabit = (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this habit?'
        )

        if (!confirmDelete) return

        setHabits(prev =>
            prev.filter(habit => habit.id !== id)
        )
    }

    // Mark / Unmark habit
    const toggleHabit = (id) => {
        setHabits(prev =>
            prev.map(habit =>
                habit.id === id
                    ? { ...habit, completed: !habit.completed }
                    : habit
            )
        )
    }

    // Progress calculation
    const completedCount = habits.filter(
        habit => habit.completed
    ).length

    const progress = habits.length === 0
        ? 0
        : Math.round((completedCount / habits.length) * 100)

    return (

        <div>

            <div className='sticky top-0 flex font-bold items-center justify-between bg-black p-2 pl-6 pr-6 pt-6 text-lg'>

                <div>
                    <h1>HabitLoop</h1>
                </div>

                <div className='cursor-pointer'>
                    {/* Existing notification icon */}
                    <svg xmlns="http://www.w3.org/2000/svg"
                        fill="#FFFFFF"
                        height="20px"
                        width="20px"
                        viewBox="0 0 611.999 611.999"
                    >
                        <g>
                            <g>
                                <g>
                                    <path d="M570.107,500.254c-65.037-29.371-67.511-155.441-67.559-158.622v-84.578c0-81.402-49.742-151.399-120.427-181.203C381.969,34,347.883,0,306.001,0c-41.883,0-75.968,34.002-76.121,75.849c-70.682,29.804-120.425,99.801-120.425,181.203v84.578c-.046,3.181-2.522,129.251-67.561,158.622-7.409,3.347-11.481,11.412-9.768,19.36c1.711,7.949,8.74,13.626,16.871,13.626h164.88c3.38,18.594,12.172,35.892,25.619,49.903c17.86,18.608,41.479,28.856,66.502,28.856c25.025,0,48.644-10.248,66.502-28.856c13.449-14.012,22.241-31.311,25.619-49.903h164.88c8.131,0,15.159-5.676,16.872-13.626C581.586,511.664,577.516,503.6,570.107,500.254z" />
                                    <path d="M306.001,119.235c-74.25,0-134.657,60.405-134.657,134.654c0,9.531,7.727,17.258,17.258,17.258c9.531,0,17.258-7.727,17.258-17.258c0-55.217,44.923-100.139,100.142-100.139c9.531,0,17.258-7.727,17.258-17.258C323.259,126.96,315.532,119.235,306.001,119.235z" />
                                </g>
                            </g>
                        </g>
                    </svg>
                </div>

            </div>

            <hr className="my-4 h-px border-0 bg-zinc-600" />

            <div className='m-4 mt-10'>

                <h1 className='font-bold text-2xl'>
                    Good Morning,Sarah!
                </h1>

                <span className='font-light text-sm'>
                    Make today a little better.
                </span>

                {/* Today's Progress */}
                <div className='mt-10 rounded-2xl text-black bg-violet-200 p-3 pl-10 pr-10'>

                    <h1 className='font-bold'>Today's Progress</h1>

                    <h1 className='flex justify-between'>
                        {completedCount} of {habits.length} habits
                        <span className='font-bold'>{progress}%</span>
                    </h1>

                    <div className='w-full bg-white rounded-full h-2 mt-3'>
                        <div
                            className='bg-violet-500 h-2 rounded-full transition-all duration-300'
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>

                </div>

                {/* Today's Habits */}
                <div className='mb-10'>

                    <h1 className='font-bold mt-10'>
                        Today's Habits
                    </h1>

                    {habits.length === 0 ? (

                        <p className='mt-5 text-gray-400'>
                            No habits added yet. Click Add to create one!
                        </p>

                    ) : (

                        <ul>

                            {habits.map(habit => (

                                <li
                                    key={habit.id}
                                    className='mt-4 p-5 text-black font-bold bg-zinc-100 rounded-2xl transition'
                                >

                                    <div className='flex justify-between items-center gap-3'>

                                        {/* Mark / Unmark */}
                                        <div
                                            onClick={() => toggleHabit(habit.id)}
                                            className={`flex-1 cursor-pointer ${
                                                habit.completed
                                                    ? 'line-through text-gray-400 opacity-60'
                                                    : ''
                                            }`}
                                        >
                                            {habit.title}

                                            <p className='text-xs font-normal mt-1'>
                                                {habit.completed ? 'Completed' : 'Active'}
                                            </p>
                                        </div>

                                        {/* Edit and Delete */}
                                        <div className='flex gap-3 items-center'>

                                            <button
                                                onClick={() => editHabit(habit)}
                                                className='text-blue-600 text-sm cursor-pointer hover:text-blue-800'
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => deleteHabit(habit.id)}
                                                className='text-red-600 text-sm cursor-pointer hover:text-red-800'
                                            >
                                                Delete
                                            </button>

                                        </div>

                                    </div>

                                </li>

                            ))}

                        </ul>

                    )}

                </div>

                {/* Add Button */}
                <div
                    onClick={openAddModal}
                    className='fixed bottom-25 right-6 bg-violet-300 hover:bg-violet-400 h-15 w-15 rounded-[50px] flex justify-center items-center cursor-pointer'
                >
                    <h1 className='text-black font-bold'>
                        Add
                    </h1>
                </div>

                {/* Add / Edit Modal */}
                {showModel && (

                    <Addpage
                        onClose={() => {
                            setShowModel(false)
                            setEditingHabit(null)
                        }}
                        editingHabit={editingHabit}
                        onAdd={editingHabit ? updateHabit : addHabit}
                    />

                )}

            </div>

        </div>
    )
}

export default Content
