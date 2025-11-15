"use client"
import React, { useState } from 'react';
import './Login.css';
import { Ajax } from '../Services/Ajax';
import { useDispatch } from 'react-redux';

export const Login = () => {

  const [data, setData] = useState({})
  const dispatch = useDispatch()

  const handleChange = (e) => {
    const { id, value } = e.target;
    setData({...data, [id]:value })

  }
  const handleClick = async () => {
    try {
      const res = await Ajax.sendPostReq("/std/login",data)
      if(res?.data?.length > 0){
        if(typeof window !== undefined){
          sessionStorage.user = res?.data?.[0]?.uid
        }
        
        dispatch({type:'LOGIN', payload:{isLogIn:true, user:res?.data?.[0]?.uid}})
      }else{
        alert('plz enter proper inputs')
      }
    } catch(ex){

    }
  }
  return (
    <>
      <div className='main_container' >
        <div className='card' >
          <h1>Log In</h1>
          <p className='inputbox'>
            <b>User id:</b> <input type='text' id='uid' placeholder='uid' onChange={handleChange} />
          </p>
          <p className='inputbox'>
            <b>Password:</b> <input type='password' id='pswd' placeholder='password' onChange={handleChange} />
          </p>
          <button className='btn' onClick={handleClick} >LogIn</button>
        </div>
      </div>
    </>
  )
}
