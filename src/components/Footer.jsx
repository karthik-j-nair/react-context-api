import { useContext } from 'react'
import { UserDataContext } from '../context/UserDataContext'

const Footer = () => {
  const data =useContext(UserDataContext);
  return (
    <div className='footer h-[10vh] bg-zinc-800'>
      <h2>Footer</h2>
      {data}
    </div>
  )
}

export default Footer
