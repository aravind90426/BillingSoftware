
import UserForm from '../../components/userForm/UserForm'
import UserList from '../../components/usersList/userList'
import './Users.css'
import React, { useEffect, useState } from 'react'
import {fetchUser} from '../../service/UserService'

const Users = () => {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    async function loadUsers() {
      try {
        setLoading(true);
        const response = await fetchUser();
        setUsers(response.data);

      }
      catch (error) {
        console.log(error);
        toast.error("unable to fetch user")
      }
      finally {
        setLoading(false);
      }
    }
    loadUsers();
  }, []);

  return (
    <div className="manage-users-container text-light">
          
          <div className="left-column">
        <UserForm setUsers={setUsers} />
          </div>
          <div className="right-column">
        <UserList users={users} setUsers={setUsers} />
          </div>
    </div>
  )
}

export default Users