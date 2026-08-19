import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {
  const [UserData, setUserData] = useState([])
  const [index, setindex] = useState(1);

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}`)
    setUserData(response.data)
  }

  useEffect(() => {
    getData()
  }, [index])

  let printUserData = <h3 className='text-gray-400 absolute top-1/2 left-1/2  -translate-x-1/2 -translate-y-1/2  font-semibold'> Loading.....</h3>

  if (UserData.length > 0) {
    printUserData = UserData.map(function (elem, idx) {
      return (
        <div key={idx} className='m-2 p-2 bg-zinc-800 rounded'>
          <a href={elem.url} target='_blank' rel='noreferrer'>
            <div className='h-40 w-44 overflow-hidden bg-white rounded-xl'>
              <img className='h-full w-full object-cover' src={elem.download_url} alt='' />
            </div>
          </a>
          <h2 className='font-bold text-lg text-center mt-2'>{elem.author}</h2>
        </div>
      )
    })
  }

  return (
    <div className='bg-black h-screen overflow-auto text-white p-5'>
     
      <div className='flex    flex-wrap gap-4'>
        {printUserData}
      </div>
      <div className ='flex justify-center gap-7 items-center p-4'>
        <button className='bg-amber-400 text-black rounded px-4 py-2 cursor-pointer active:scale-95 font-semibold' onClick={()=>{
          if(index>1){
            setindex(index-1)
            setUserData([])
          }
        }}> Prev</button>
        <button className='bg-amber-400 text-black rounded px-4 py-2 cursor-pointer active:scale-95 font-semibold 'onClick={()=>{
          setUserData([])
          setindex(index+1)} } 
          >Next</button>
      </div>
    </div>
  )
}

export default App