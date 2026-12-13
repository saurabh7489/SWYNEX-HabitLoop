import { useState, useEffect } from 'react'
import Addpage from './Addpage'

function Content() {

    const [showModel, setShowModel] = useState(false)

    // Load habits from LocalStorage
    const [habits, setHabits] = useState(() => {
        const savedHabits = localStorage.getItem('habits')
        return savedHabits ? JSON.parse(savedHabits) : []
    })

    // Save habits whenever they change
    useEffect(() => {
        localStorage.setItem('habits', JSON.stringify(habits))
    }, [habits])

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

    // Complete or uncomplete habit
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

    // Continue with your return JSX below

  return (

    <div>
<div className='sticky top-0  flex   font-bold items-center justify-between bg-black p-2 pl-6 pr-6 pt-6 text-lg'>
<div> <h1 className=''>HabitLoop</h1></div>
<div className='cursor-pointer'>
    <svg xmlnsXlink="http://www.w3.org/2000/svg" xmlnsxlink:xlink="http://www.w3.org/1999/xlink" fill="#FFFFFF" height="20px" width="20px"   viewBox="0 0 611.999 611.999" xmlSpace="preserve">
<g>
	<g>
		<g>
			<path d="M570.107,500.254c-65.037-29.371-67.511-155.441-67.559-158.622v-84.578c0-81.402-49.742-151.399-120.427-181.203     C381.969,34,347.883,0,306.001,0c-41.883,0-75.968,34.002-76.121,75.849c-70.682,29.804-120.425,99.801-120.425,181.203v84.578     c-0.046,3.181-2.522,129.251-67.561,158.622c-7.409,3.347-11.481,11.412-9.768,19.36c1.711,7.949,8.74,13.626,16.871,13.626     h164.88c3.38,18.594,12.172,35.892,25.619,49.903c17.86,18.608,41.479,28.856,66.502,28.856     c25.025,0,48.644-10.248,66.502-28.856c13.449-14.012,22.241-31.311,25.619-49.903h164.88c8.131,0,15.159-5.676,16.872-13.626     C581.586,511.664,577.516,503.6,570.107,500.254z M484.434,439.859c6.837,20.728,16.518,41.544,30.246,58.866H97.32     c13.726-17.32,23.407-38.135,30.244-58.866H484.434z M306.001,34.515c18.945,0,34.963,12.73,39.975,30.082     c-12.912-2.678-26.282-4.09-39.975-4.09s-27.063,1.411-39.975,4.09C271.039,47.246,287.057,34.515,306.001,34.515z      M143.97,341.736v-84.685c0-89.343,72.686-162.029,162.031-162.029s162.031,72.686,162.031,162.029v84.826     c0.023,2.596,0.427,29.879,7.303,63.465H136.663C143.543,371.724,143.949,344.393,143.97,341.736z M306.001,577.485     c-26.341,0-49.33-18.992-56.709-44.246h113.416C355.329,558.493,332.344,577.485,306.001,577.485z"/>
			<path d="M306.001,119.235c-74.25,0-134.657,60.405-134.657,134.654c0,9.531,7.727,17.258,17.258,17.258     c9.531,0,17.258-7.727,17.258-17.258c0-55.217,44.923-100.139,100.142-100.139c9.531,0,17.258-7.727,17.258-17.258     C323.259,126.96,315.532,119.235,306.001,119.235z"/>
		</g>
	</g>
</g>
</svg>
</div>

    </div>


 <hr className="my-4 h-px border-0 bg-zinc-600" />

    <div className='m-4 mt-10 '>
        <h1 className='font-bold text-2xl'>Good Morning,Sarah!</h1>
        <span className='font-light text-sm'>Make today a little better.</span>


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


      <div className='mb-10'>
    <h1 className='font-bold mt-10'>Today's Habits</h1>

    {habits.length === 0 ? (
        <p className='mt-5 text-gray-400'>
            No habits added yet. Click Add to create one!
        </p>
    ) : (
        <ul>
            {habits.map((habit) => (
                <li
                    key={habit.id}
                    onClick={() => toggleHabit(habit.id)}
                    className={`mt-4 p-6 text-black font-bold bg-zinc-100 rounded-2xl cursor-pointer transition ${
                        habit.completed
                            ? 'line-through text-gray-400 opacity-60'
                            : ''
                    }`}
                >
                    {habit.title}
                </li>
            ))}
        </ul>
    )}
</div>

        <div>
                
            <div onClick={() => {setShowModel(true)}}
             className=' fixed bottom-25 right-6 bg-violet-300 hover:bg-violet-400 h-15 w-15 rounded-[50px] flex justify-center items-center'>

                <h1 className='text-black font-bold cursor-pointer'>Add</h1>
               
            </div>
             {showModel && (<Addpage onClose={() => setShowModel(false)}   onAdd={addHabit} /> )}
           
          

        </div>
        
    </div>
    </div>
  )

}
export default Content