
import React, { useState, useRef, useEffect } from 'react';

function Addpage({ onClose, onAdd, editingHabit }) {

    const [habitName, setHabitName] = useState(
        editingHabit ? editingHabit.title : ''
    );

    const modelRef = useRef();

    useEffect(() => {
        setHabitName(editingHabit ? editingHabit.title : '');
    }, [editingHabit]);

    const closeModel = (e) => {
        if (e.target === modelRef.current) {
            onClose();
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!habitName.trim()) return;

        onAdd(habitName.trim());
        setHabitName('');
    };

    return (
        <div
            ref={modelRef}
            onClick={closeModel}
            className='fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center'
        >
            <div className='mt-10 flex flex-col gap-5 text-white'>

                <button
                    onClick={onClose}
                    className='place-self-end cursor-pointer'
                >
                    X
                </button>

                <div className='bg-zinc-400 rounded-xl px-20 py-10 flex flex-col items-center gap-5 mx-5'>

                    <h1 className='font-extrabold'>
                        {editingHabit ? 'Edit your habit' : 'Add your habit'}
                    </h1>

                    <p className='font-bold max-w-md text-center'>
                        {editingHabit
                            ? 'Update your habit details.'
                            : 'Want to build your Habit!?'}
                    </p>

                    <form onSubmit={handleSubmit}>

                        <input
                            type="text"
                            value={habitName}
                            placeholder='Enter your Habit'
                            required
                            onChange={(e) => setHabitName(e.target.value)}
                            className='w-full px-4 py-3 bg-violet-200 border-gray-300 rounded-md text-black'
                        />

                        <button
                            type='submit'
                            className='mt-4 w-full px-5 py-3 font-medium rounded-md bg-black cursor-pointer'
                        >
                            {editingHabit ? 'Save Changes' : 'Add'}
                        </button>

                    </form>

                </div>
            </div>
        </div>
    );
}

export default Addpage;

