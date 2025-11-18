import { useLocation, useNavigate } from 'react-router-dom';

const UserDetails = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const user = location.state;

    if (!user) {
        return (
            <div className='min-h-screen bg-gray-50 flex items-center justify-center'>
                <div className='text-center'>
                    <h2 className='text-xl text-gray-600'>No user data found</h2>
                    <button
                        onClick={() => navigate('/')}
                        className='mt-4 text-blue-600 hover:underline'
                    >
                        Go back home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className='min-h-screen bg-gray-50'>
            <main className='w-full px-4 sm:px-6 md:w-[90%] lg:w-[75%] xl:w-[65%] mx-auto py-6 sm:py-8'>
                <button
                    onClick={() => navigate('/')}
                    className='flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-5 group'
                >

                    <span className='text-sm font-medium cursor-pointer'>Back</span>
                </button>

                <div className='bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden'>
                    {/* Header Section */}
                    <div className='bg-gradient-to-r from-red-500 to-red-600 px-6 py-8 text-white'>
                        <div className='flex items-center gap-3 mb-2'>
                            <div>
                                <h1 className='text-2xl sm:text-3xl font-bold'>{user.name}</h1>
                                <p className='text-red-100 text-sm mt-1'>@{user.username}</p>
                            </div>
                        </div>
                    </div>

                    <div className='p-6 space-y-6'>
                        {/* Contact Information */}
                        <div>
                            <h3 className='text-xs uppercase tracking-wide text-gray-500 font-semibold mb-3'>Contact Information</h3>
                            <div className='space-y-3'>
                                <div className='flex items-start gap-3'>

                                    <div>
                                        <p className='text-sm text-gray-500'>Email</p>
                                        <p className='text-gray-900'>{user.email}</p>
                                    </div>
                                </div>
                                <div className='flex items-start gap-3'>

                                    <div>
                                        <p className='text-sm text-gray-500'>Phone</p>
                                        <p className='text-gray-900'>{user.phone}</p>
                                    </div>
                                </div>
                                <div className='flex items-start gap-3'>

                                    <div>
                                        <p className='text-sm text-gray-500'>Website</p>
                                        <a href={`http://${user.website}`} className='text-blue-600 hover:underline'>
                                            {user.website}
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <hr className='border-gray-200' />

                        {/* Address Section */}
                        <div>
                            <h3 className='text-xs uppercase tracking-wide text-gray-500 font-semibold mb-3'>Address</h3>
                            <div className='flex items-start gap-3'>

                                <div>
                                    <p className='text-gray-900'>{user.address.suite}, {user.address.street}</p>
                                    <p className='text-gray-900'>{user.address.city}, {user.address.zipcode}</p>
                                    <p className='text-sm text-gray-500 mt-1'>
                                        Coordinates: {user.address.geo.lat}, {user.address.geo.lng}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <hr className='border-gray-200' />

                        {/* Company Section */}
                        <div>
                            <h3 className='text-xs uppercase tracking-wide text-gray-500 font-semibold mb-3'>Company</h3>
                            <div className='flex items-start gap-3'>

                                <div>
                                    <p className='text-gray-900 font-medium'>{user.company.name}</p>
                                    <p className='text-sm text-gray-600 mt-1'>{user.company.catchPhrase}</p>
                                    <p className='text-sm text-gray-500 mt-1'>{user.company.bs}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default UserDetails;