import React from 'react'
import { CiEdit } from "react-icons/ci";
import { MdDelete } from "react-icons/md";
const Card = ({item , key ,onDelete , onEdit , index}) => {
  return (
  <div className=' w-[100%] lg:w-[80%] sm:w-[80%]' key={key}>

      <div className='flex  px-3 py-4 border-1 border-[#0057FB] justify-between m-2 rounded '>
        <div className="flex justify-center items-center m-1">
            <p className='w-[30px] h-[30px] rounded-4xl bg-[#0057FB] flex justify-center items-center m-2'>{index + 1}</p>
            <p className='font-bold m-2'>{item.task}</p>
            
        </div>
        <div className="flex">
            <button className='bg-[#0057FB] px-4 py-4 rounded m-1 cursor-pointer' onClick={()=>{onEdit(index)}}>
                <CiEdit/>
            </button>
                        <button className='border-1 border-[#0057FB] px-4 py-4 rounded m-1 cursor-pointer' onClick={()=>{onDelete(index)}}>
               <MdDelete/>
            </button>
        </div>
      </div>
    </div>
  )
}

export default Card
