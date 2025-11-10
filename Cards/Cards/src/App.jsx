import { useState } from 'react'
import { Cards } from './Components/Cards'
import Data from './Details.json';

function App() {


  return (
    <>
    <div className="parent">
     {Data.map((item,index)=>{
            return <Cards Details={item}/>
        })}
    </div>
    </>
  )
}

export default App
