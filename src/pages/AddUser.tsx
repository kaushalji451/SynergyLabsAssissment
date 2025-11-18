import { useState } from 'react'
import { useForm } from "react-hook-form"
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { toast, ToastContainer, Bounce } from 'react-toastify';

type Inputs = {
    name: string,
    username: string,
    phone: number,
    website: string,
    email: string,
}

const AddUser = () => {
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors } } = useForm<Inputs>();
    const [loading, setLoading] = useState(false);

    // Handle form submission
    const onsubmit = async (data: Inputs) => {
        setLoading(true);
        try {
            let res = await axios.post('https://jsonplaceholder.typicode.com/users', data);
            if (res.status === 201) {
                toast("User Added Successfully");
                setLoading(false);
            }
            setTimeout(() => {
                navigate('/');
            }, 2000);
        } catch (error) {
            toast("Error adding user");
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={2000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition={Bounce}
            />
            <div className='min-h-screen bg-gray-50'>
                <main className='w-full px-4 sm:px-6 md:w-[85%] lg:w-[70%] xl:w-[60%] mx-auto py-6 sm:py-8 md:py-10'>
                    <button
                        onClick={() => navigate('/')}
                        className='flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-5 group'
                    >

                        <span className='text-sm font-medium cursor-pointer'>Back</span>
                    </button>
                    <div className='bg-white rounded-lg shadow-sm p-5 sm:p-6 md:p-8'>
                        <h1 className='text-xl sm:text-2xl font-semibold text-gray-800 mb-6 sm:mb-8'>Add New User</h1>
                        {/* Add Form */}
                        <form onSubmit={handleSubmit(onsubmit)} className='space-y-4 sm:space-y-5'>
                            {/* name field */}
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-1.5'>Name</label>
                                <input
                                    {...register("name", { required: true })}
                                    className='w-full px-3 py-2 sm:py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                                    placeholder='Enter your name'
                                />
                                {errors.name && <span className='text-red-500 text-xs sm:text-sm mt-1 block'>This field is required</span>}
                            </div>
                            {/* email field */}
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-1.5'>Email</label>
                                <input
                                    {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
                                    type='email'
                                    className='w-full px-3 py-2 sm:py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                                    placeholder='your.email@example.com'
                                />
                                {errors.email && <span className='text-red-500 text-xs sm:text-sm mt-1 block'>This field is required and must be a valid email address</span>}
                            </div>
                            {/* username field */}
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-1.5'>Username</label>
                                <input
                                    {...register("username", { required: true })}
                                    className='w-full px-3 py-2 sm:py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                                    placeholder='Choose a username'
                                />
                                {errors.username && <span className='text-red-500 text-xs sm:text-sm mt-1 block'>This field is required</span>}
                            </div>
                            {/* phone field */}
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-1.5'>Phone</label>
                                <input
                                    {...register("phone", { required: true, minLength: 10, maxLength: 10 })}
                                    type='tel'
                                    className='w-full px-3 py-2 sm:py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                                    placeholder='Your phone number'
                                />
                                {errors.phone && <span className='text-red-500 text-xs sm:text-sm mt-1 block'>Minimum Length is 10</span>}
                            </div>
                            {/* website field */}
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-1.5'>Website</label>
                                <input
                                    {...register("website", { required: true, pattern: /^(https?:\/\/)?([\w-]+(\.[\w-]+)+)(\/[\w-]*)*\/?$/i })}
                                    type='url'
                                    className='w-full px-3 py-2 sm:py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                                    placeholder='https://yourwebsite.com'
                                />
                                {errors.website && <span className='text-red-500 text-xs sm:text-sm mt-1 block'>This field is required and must be a valid URL</span>}
                            </div>
                            {/* submit button */}
                            <div className='pt-2'>
                                <button
                                    disabled={loading}
                                    type='submit'
                                    className={`w-full sm:w-auto px-6 py-2.5 sm:py-3 bg-green-500 text-white font-medium rounded-md hover:bg-green-600 transition-colors ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    {loading ? 'Adding User...' : 'Add User'}
                                </button>
                            </div>
                        </form>
                    </div>
                </main>
            </div>
        </>
    )
}

export default AddUser