import React, { useState } from 'react'
import { MdDeleteForever } from "react-icons/md";

function Todolist() {

  const [getValue, setGetValue] = useState('')
  const [putValue, setPutValue] = useState([])

  const AddTask = () => {
    if (getValue.trim() !== "") {
      setPutValue([getValue,...putValue])
      setGetValue('')
    }
  };

  const deleteItems=(index)=>{
    let newList=[...putValue]
    newList.splice(index,1)
    setPutValue([...newList])
  }

  return (
    <>
      <div className="container">
        <div className="col-sm-8 bg-dark rounded-3 height mx-auto p-3 my-5">
          <h2 className='text-center text-light'>To Do List</h2>
          <div className='ps-3 input-box'>
            <input type="text" value={getValue} onChange={(e) => setGetValue(e.target.value)} className='p-1 rounded-2  w-75' />
            <button  onClick={AddTask} className='px-2 py-1 ms-2 rounded-1 bg-primary '> + Add</button>
          </div>
          <h5 className='mt-3 text-center text-light'>Task List</h5>

          {
            putValue.map((item, index) => {
              return (
                <>
                  <div className="row"></div>
                  <div className=' content-box p-1 my-2'>
                    <span className='w-50 ps-2 text-light'>{item}</span>
                    <div className='w-50 delete-edit'>
                      <button onClick={()=>deleteItems(index)} className='  btn1 ms-1 px-2 py-1 text-danger'> Delete <MdDeleteForever /> </button>
                    </div>
                  </div>
                </>
              )
            })
          }
        </div>
      </div>
    </>
  )
}

export default Todolist
