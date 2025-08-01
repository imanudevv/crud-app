import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { deleteUser } from './UserReducer'

function Home() {
    const users = useSelector((state)=> state.users);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    console.log('Home component - users:', users)

    const handleDelete = (id) => {
        dispatch(deleteUser({ id }));
    }

    const handleEdit = (user) => {
        const editUrl = `/edit/${user.id}`;
        console.log('Edit button clicked for user:', user);
        console.log('Navigating to URL:', editUrl);
        navigate(editUrl);
    }

  return (
    
        <div className='container'>
          <h2>Crud App with JSON Server</h2>
        <button className='btn btn-success my-3' onClick={() => navigate('/create')}>Create +</button>
        <table className='table'>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {users.map((user) => (
                    <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>
                            <button className='btn btn-primary me-2' onClick={() => handleEdit(user)}>Edit</button>
                            <button className='btn btn-danger' onClick={() => handleDelete(user.id)}>Delete</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
    
  )
}

export default Home