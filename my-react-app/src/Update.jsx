import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

function Update() {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    
    const { id } = useParams(); // Gets the ID from the URL (/update/5)
    const navigate = useNavigate();

    // Step 1: Fetch existing user data when page loads
    useEffect(() => {
        axios.get(`http://localhost:8081/getrecord/${id}`)
            .then(res => {
                setName(res.data[0].name);
                setPhone(res.data[0].phone);
                setEmail(res.data[0].email);
            })
            .catch(err => console.log(err));
    }, [id]);

    // Step 2: Handle the Update submission
    const handleSubmit = (e) => {
        e.preventDefault();
        axios.put(`http://localhost:8081/update/${id}`, { name, phone, email })
            .then(res => {
                navigate('/');
            })
            .catch(err => console.log(err));
    }

    return (
        <div className='d-flex vh-100 bg-primary justify-content-center align-items-center'>
            <div className='w-50 bg-white rounded p-3'>
                <form onSubmit={handleSubmit}>
                    <h2>Update User</h2>
                    <div className='mb-2'>
                        <label>Name</label>
                        <input type="text" value={name} className='form-control' 
                        onChange={e => setName(e.target.value)} />
                    </div>
                    <div className='mb-2'>
                        <label>Phone</label>
                        <input type="text" value={phone} className='form-control' 
                        onChange={e => setPhone(e.target.value)} />
                    </div>
                    <div className='mb-2'>
                        <label>Email</label>
                        <input type="email" value={email} className='form-control' 
                        onChange={e => setEmail(e.target.value)} />
                    </div>
                    <button className='btn btn-success'>Update</button>
                </form>
            </div>
        </div>
    );
}
export default Update;