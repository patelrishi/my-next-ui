"use client"
import Link from 'next/link';
import React from 'react';
import './NavBar.css';


const NavBar = () => {
  return (
    <>
    <div className='navbar'>
    <div className='list' >
        <Link href='/' >Home</Link>
        <Link href='/Register'>Register</Link>
        <Link href='/GetStudents'>GetStudents</Link>
    </div>
    </div>
    </>
  )
}
export default NavBar;