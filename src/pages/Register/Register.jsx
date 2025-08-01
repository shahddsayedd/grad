import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Register() {
    const [form, setForm] = useState({
        id: "",
        userName: "",
        email: "",
        password: ""
    });
    const [success, setSuccess] = useState(null);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    function handleChange(e) {
        setForm({...form, [e.target.name]: e.target.value})
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setSuccess(null);
        setError(null);

        try {
            const response = await axios.post(`https://fakestoreapi.com/users`, {
                id: form.id,
                username: form.userName,
                email: form.email,
                password: form.password
            });
            if (response.status == 200 || response.status === 201) {
                setSuccess("Registeration Success")
                navigate("/Products")
            }
        } catch (error) {
            setError("Registeration Failed")
            console.log(error);
        }
        
    }

    return (
        <>
            <div className="container p-3 mx-auto w-100 text-center">
                <h2 className='mb-3'>Register</h2>
                <form onSubmit={handleSubmit}>
                    <input className='form-control text-center' type="number" name='id' placeholder='Enter id' value={form.id} onChange={handleChange} required/>
                    <input className='form-control text-center my-3' type="text" name='userName' placeholder='Enter username' value={form.userName} onChange={handleChange} required/>
                    <input className='form-control text-center my-3' type="email" name='email' placeholder='Enter email address' value={form.email} onChange={handleChange} required/>
                    <input className='form-control text-center my-3' type="password" name='password' placeholder='Enter password' value={form.password} onChange={handleChange} required/>
                    <button type="submit" className="btn btn-primary my-3">Register</button>
                </form>
                {success && <div className='text-success'>{success}</div>}
                {error && <div className='text-danger'>{error}</div>}
            </div>
        </>
    ) 
}
