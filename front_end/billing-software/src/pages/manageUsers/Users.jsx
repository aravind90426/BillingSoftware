import UserForm from '../../components/userForm/UserForm'
import UserList from '../../components/usersList/userList'
import './Users.css'
import React from 'react'

const Users = () => {
  return (
    <div className="manage-users-container text-light">
          
          <div className="left-column">
              <UserForm/>
          </div>
          <div className="right-column">
              <UserList/>
          </div>
    </div>
  )
}

export default Users