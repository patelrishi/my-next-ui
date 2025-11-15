"use client"
import React from 'react';
import "./Register.css";
import NavBar from '../Navbar/page';
import { useState } from "react";

 const Register = ()=>{
    const [data, setData] =useState({})

    const handleChange = (e) => {
        const {name, value} =e.target;
        setData({...data , [name]: value})
    }

    const handleClick = async() => {
        const dataObj = {
            'data':data
        }
        try{
            const res =  await fetch("https://my-server-4kvq.vercel.app/std/student",{
                method:"post",
                headers:{'content-type':'application/json'},
                body:JSON.stringify(dataObj)
            })
            const result = await res.json()
            const {acknowledged, insertedId}= result;
            if(acknowledged && insertedId){
                alert('successfully Register')
            } else{
                alert('Registration failed')
            }

        } catch(err){
            console.error(err.message)
        }

    }
    return (
        <>
        <NavBar />
        <div className='main' >

            <div className='card'>
                <h1>Registration Form</h1>
            
                    <p>
                        <b>Name: </b> <input type='text'name='name' placeholder='Name' onChange={handleChange} />
                    </p>
                

                    <p>
                        <b>Password: </b> <input type='number' name='password' placeholder='Password' onChange={handleChange} />

                    </p>
            
                    <p className='textarea'>
                        <b>Location: </b> <textarea type='text' name='location' placeholder='Location' onChange={handleChange} />

                    </p>
                <button onClick={handleClick} >Register</button>
            </div>
        </div>
        </>
    )
}

export default Register;