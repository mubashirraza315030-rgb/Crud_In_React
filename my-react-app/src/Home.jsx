import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'


function Home() {
    const [data, setData] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:8081/')
            .then(res => setData(res.data))
            .catch(err => console.log(err));

    }, []);

    const handleDelete = (id) => {
        // Ensure there is a slash after 'delete'
        axios.delete('http://localhost:8081/delete/' + id)
            .then(res => {
                // This reloads the page to show the updated list
                window.location.reload();
            })
            .catch(err => console.log(err));
    }


    return (
        <div className='d-flex justify-content-center align-items-center bg-dark vh-100'>

            <div className='bg-white rounded w-50 p-4'>
                <h2>My CRUD App</h2>

                <Link to="/create" className='btn btn-success'>Add +</Link>

                <table className='table'>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Phone</th>
                            <th>Email</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((d, i) => (
                            <tr key={i}>
                                <td>{d.name}</td>
                                <td>{d.phone}</td>
                                <td>{d.email}</td>
                                <td>
                                    <Link to={`/update/${d.id}`} className='btn btn-sm btn-primary'>Update</Link>
                                    <button onClick={() => handleDelete(d.id)} className='btn btn-sm btn-danger ms-2'>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>

                </table>

            </div>
        </div>
    )
}

export default Home
