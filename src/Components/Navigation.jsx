import React from 'react'
import { useNavigate } from 'react-router-dom'

const Navigation = () => {

    const navigat=useNavigate()

    const login=()=>{

        navigat('/About')
}

  return (
    <>
    <div>
         <div>
            <form className=' border-2 h-30 mt-3 rounded-2xl w-70 ml-70 align-middle text-center'>
                <input type='text' placeholder='write something' className='border-2 p-2 mt-0.5'/>
                <div>
                <button onClick={login} className='bg-amber-500 text-black rounded-2xl mt-5 p-1'>LOGIN</button>
                </div>
            </form>
        </div>
        </div>
    </>
  )
}

export default Navigation