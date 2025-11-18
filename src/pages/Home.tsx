import { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer, Bounce } from 'react-toastify';
import Loading from '../components/Loading';

const Home = () => {
    const [userData, setUserData] = useState([]);
    const navigate = useNavigate();
    const [deletingId, setDeletingId] = useState<number | null>(null);

    // Fetch User Data
    let fetchUserData = async () => {
        try {
            let data = await axios.get('https://jsonplaceholder.typicode.com/users');
            setUserData(data.data);
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        fetchUserData();
    }, [])

    // Delete User
    const handleDeleteUser = async (id: number) => {
        setDeletingId(id); // start loading for that button
        try {
            let res = await axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`);
            if (res.status === 200) {
                toast('User Deleted Successfully', { type: 'success' });
                fetchUserData();
            }
        } catch (error) {
            toast("Error deleting user");
        } finally {
            setDeletingId(null);
        }
    };

    // Edit User
    const handleEdit = (user: any) => {
        navigate('/edit', { state: { user } });
    }

    // Loading State
    if (userData.length === 0) {
        return (
            <Loading />
        )
    }

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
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
                <main className='w-full px-4 sm:px-6 md:w-[90%] lg:w-[80%] xl:w-[70%] mx-auto py-6 sm:py-8 md:py-10'>
                    <div className='flex justify-end mb-4 sm:mb-5'>
                        <Link
                            to={'/add'}
                            className="text-white bg-gradient-to-r from-green-400 via-green-500 to-green-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-green-300 font-medium rounded-md text-sm px-4 sm:px-5 py-2 sm:py-2.5 transition-all"
                        >
                            Add New User
                        </Link>
                    </div>

                    <div className='space-y-2 sm:space-y-3'>
                        {userData && userData.map((user: any, idx) => (
                            <div
                                key={idx}
                                className='bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-3 sm:p-4 border border-gray-200'
                            >
                                <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-4'>
                                    <Link
                                        to={`/user/${user.id}`}
                                        state={user}
                                        className='flex-1 min-w-0'
                                    >
                                        <div className='flex items-center gap-3 sm:gap-4'>
                                            <span className='text-sm font-medium text-gray-500 shrink-0'>Name:</span>
                                            <span className='text-sm sm:text-base text-gray-800 font-medium truncate'>{user.name}</span>
                                        </div>
                                        <div className='flex items-center gap-3 sm:gap-4'>
                                            <span className='text-sm font-medium text-gray-500 shrink-0'>Email:</span>
                                            <span className='text-sm sm:text-base text-gray-800 font-medium truncate'>{user.email}</span>
                                        </div>
                                    </Link>

                                    <div className='flex gap-2 sm:gap-3 sm:shrink-0'>
                                        <button
                                            onClick={() => handleEdit(user)}
                                            className="text-white bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-md text-sm px-4 py-2 text-center transition-all flex-1 sm:flex-none sm:w-20"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => handleDeleteUser(user.id)}
                                            disabled={deletingId === user.id}
                                            className={`text-white bg-gradient-to-r from-red-400 via-red-500 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-md text-sm px-4 py-2 text-center transition-all flex-1 sm:flex-none sm:w-20 
                                            ${deletingId === user.id ? "opacity-50 cursor-not-allowed" : ""}
                                                `}
                                        >
                                            {deletingId === user.id ? "Deleting" : "Delete"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </main>
            </div>
        </>
    )
}

export default Home