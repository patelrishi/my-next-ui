"use client";
import React, { useEffect, useState } from 'react'
import NavBar from '../Navbar/NavBar';
import './GetStudents.css';
import { Ajax } from '../Services/Ajax';


const GetStudents = () => {

  const [std, setStd]= useState({})

    const getUsers = async()=>{
      try{
        const res = await Ajax.sendGetReq('/std/get-student')

        setStd(res?.data)
      } catch(err){
         console.error(err.message)
        }
    }
    useEffect(()=>{
       getUsers()
    },[])

  const handleDelete =()=>{
    alert("deletes")
  }

  return (
    <>
    <NavBar />
     <div>GetStudents</div>
     <div className='btn_container'>
      <button className='btn_getstd'>GetStudents</button>
      </div>
       { std?.length > 0 ?
        <div className='table-container'>
         <table className='table'>
          <thead>
           <tr>
             <th>S.NO</th>
             <th>Name</th>
             <th>RollNo</th>
             <th>ID</th>
             <th>Course</th>
             <th>Rank</th>
             <th>Location</th>
             <th>Delete</th>
           </tr>
          </thead>
          <tbody> 
            {
              std?.length > 0 && std?.map((object, index)=>{
              const {_id,id,name,rno,course,rank,loc} = object;
              return  <tr key={_id}>
                <td>{index+1}</td>
                <td>{name}</td>
                <td>{rno || '-'}</td>
                <td>{id}</td>
                <td>{course|| '-'}</td>
                <td>{rank|| '-'}</td>
                <td>{loc|| '-'}</td>
                <td><button onClick={handleDelete}>Delete</button></td>
              </tr>
             })  
            }
          </tbody>
        </table>
        </div> : "if you want Student Data then Click the Button...!"
      }
      
     </>
    
  )
}
export default GetStudents;

// try{
//         const res = await fetch('https://my-server-b1r2.vercel.app/std/get-student/',{
      
//         method:'get',
//         headers:{'content-type':'applications/json',}
//       })
//       const result =await res.json()
//       setStd(result)
//       console.log(std)
//     }catch(err){
//       console.error(err.message)
//     }