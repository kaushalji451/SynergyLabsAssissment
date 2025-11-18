const UserCardSkeleton = () => {
    return (
        <div className="bg-white rounded-lg shadow-sm p-3 sm:p-4 border border-gray-200 animate-pulse">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-4">
                <div className="flex-1 min-w-0 space-y-3">
                    <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                    <div className="h-4 bg-gray-300 rounded w-2/3"></div>
                </div>

                <div className="flex gap-2 sm:gap-3 sm:shrink-0">
                    <div className="h-8 w-20 bg-gray-300 rounded"></div>
                    <div className="h-8 w-20 bg-gray-300 rounded"></div>
                </div>
            </div>
        </div>
    );
};
export default UserCardSkeleton;