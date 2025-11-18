import { Route,Routes } from 'react-router-dom'
import Home from './pages/Home'
import AddUser from './pages/AddUser'
import EditUser from './pages/EditUser'
import UserDetailedpage from './pages/UserDetailedpage'
const App = () => {
  return (
   <>
  <Routes>
    <Route path="/*" element={<Home />} />
    <Route path="/add" element={<AddUser />} />
    <Route path="/edit" element={<EditUser />} />
    <Route path="/user/:id" element={<UserDetailedpage />} />
  </Routes>
   </>
  )
}

export default App
