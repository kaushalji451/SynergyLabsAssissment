import UserCardSkeleton from './UserCardSkeleton'

const Loading = () => {
    return (
        <div className='min-h-screen bg-gray-50'>
            <main className='w-full px-4 sm:px-6 md:w-[90%] lg:w-[80%] xl:w-[70%] mx-auto py-6 sm:py-8 md:py-10'>
                <div className='flex justify-end mb-4 sm:mb-5'>
                    <div className="h-10 w-32 bg-gray-300 rounded animate-pulse"></div>
                </div>

                <div className='space-y-3'>
                    {[...Array(5)].map((_, i) => (
                        <UserCardSkeleton key={i} />
                    ))}
                </div>
            </main>
        </div>
    )
}

export default Loading
