import { useContext } from 'react'
import { UserDataContext } from '../context/UserDataContext'

const Sections = () => {
  const data = useContext(UserDataContext);
  return (
    <div className='sections h-[80vh] bg-zinc-950'>
      <h3>Sections</h3>
      {data}
    </div>
  )
}

export default Sections
