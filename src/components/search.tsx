import React from 'react'

const search = () => {
  return (
        <div className="flex justify-center relative ">
        <div className="border w-150 p-3 rounded-4xl mt-15 backdrop-blur-sm">
           <input type="search" placeholder="Search Token or Contact Address" className=" outline-none focus:none w-120"/>
        </div>
        <p  className="absolute top-17.25 right-100 border px-5 py-1 cursor-pointer rounded-2xl bg-cyan-900 hover:bg-cyan-950">SCOPE IT</p>
       
      </div>
  )
}

export default search