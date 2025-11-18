import { Link } from 'react-router-dom'
const Navbar = () => {
    return (
        <nav className='bg-red-500 px-4 sm:px-6 md:px-10 h-14 sm:h-16 flex items-center shadow-sm'>
            <Link to={"/"} className='font-bold text-lg sm:text-xl text-white'>Todo App</Link>
        </nav>
    )
}

export default Navbar
