import { UserDataContext } from "./UserDataContext.js";

const UserContext = ({children}) => {
    const data = "karthik";
  return (
    <div className='user-div'>
      <UserDataContext value={data}>
        {children}
      </UserDataContext>
    </div>
  )
}

export default UserContext
