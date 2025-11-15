"use client";
import React, { useState } from 'react'
import NavBar from '../Navbar/page';
import './GetStudents.css'

const GetStudents = () => {

  const [std, setStd]= useState({})

  const handleClick= async()=>{
    alert('hiii')
    try{
        const res = await fetch('https://my-server-dncq.vercel.app/std/get-student/',{
      
        method:'get',
        headers:{'content-type':'applications/json'}
      })
      const result =await res.json()
      setStd(result)
      console.log(std)
    }catch(err){
      console.error(err.message)
    }
  }
  return (
    <>
    <NavBar />
    <div>GetStudents</div>
    <div className='btn_container'>
      <button className='btn_getstd' onClick={handleClick} >GetStudents</button>
    </div>
      
    </>
    
  )
}
export default GetStudents;