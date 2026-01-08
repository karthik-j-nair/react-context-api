import { useContext } from 'react'
import { UserDataContext } from '../context/UserDataContext'

const Navbar = () => {
  const data =useContext(UserDataContext);
  return (
    <div className='nav h-[10vh] bg-zinc-800 flex justify-between items-center px-20'>
      <h1 className='text-2xl'>Navbar</h1> 
      {data}
    </div>
  )
}

export default Navbar
