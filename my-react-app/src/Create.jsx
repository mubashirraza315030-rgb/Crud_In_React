import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Create() {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post('http://localhost:8081/create', { name, phone, email })
            .then(res => navigate('/'))
            .catch(err => console.log(err));
    }

    return (
        <div className='d-flex vh-100 bg-primary justify-content-center align-items-center'>
            <div className='w-50 bg-white rounded p-3'>
                <form onSubmit={handleSubmit}>
                    <h2>Add User</h2>
                    <div className='mb-2'>
                        <label>Name</label>
                        <input type="text" className='form-control' onChange={e => setName(e.target.value)} />
                    </div>
                    <div className='mb-2'>
                        <label>Phone</label>
                        <input type="text" className='form-control' onChange={e => setPhone(e.target.value)} />
                    </div>
                    <div className='mb-2'>
                        <label>Email</label>
                        <input type="email" className='form-control' onChange={e => setEmail(e.target.value)} />
                    </div>
                    <button className='btn btn-success'>Submit</button>
                </form>
            </div>
        </div>
    );
}
export default Create;