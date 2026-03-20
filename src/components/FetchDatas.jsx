
import React, { useState, useEffect } from 'react';

const FetchDatas = () => {


  const[data,setData] = useState([])



  const fetchData = async () => {
    try {

      const fetchDataNew = await fetch("https://dummyjson.com/users")
      console.log(fetchDataNew);
      const res= await fetchDataNew.json()
      setData(res.users);

    }catch (error){

      console.log("something went wrong",error);
    }
  }

  useEffect(() => {
    fetchData();
  }, [])

    const handleClick = (e)=>{

      alert(e.age)
    }
  




  return (
    <>

    <h1>Fetch Datas</h1>
    <div className='bg-black text-white p-10 flex flex-wrap gap-10 justify-center'>
      {data.map((e,i)=>(
        <div key={i} className='bg-green-600 rounded-2xl text-white p-2 w-50 h-80 align-items-center flex flex-col justify-center'>
          <img src={e.image} alt={e.firstName} />
          <h1>{e.firstName}</h1>
          <p>{e.age}</p>
          <p>{e.phone}</p>
          <button className='bg-black text-white p-2 w-30 rounded-2xl ' onClick={()=>handleClick(e)}>Book Now..</button>
        </div>
      ))}
    </div>



    </>
  )
}

export default FetchDatas