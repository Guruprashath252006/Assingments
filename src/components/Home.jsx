import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {

    const navigate = useNavigate()

    const handleClick = () => {
        navigate('/assignment1')
    }
  return (
    <>
    <div className='bg-green-800 p-10 '>
        <button className='bg-black text-white p-2 w-30 rounded-2xl ' onClick={handleClick}>Assignment Fetch</button>
    </div>
    
    
    </>
  )
}

export default Home