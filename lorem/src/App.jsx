import React, { useState } from 'react';
import data from './data';
function App() {
  
  const [count, setCount] = useState(0)
  const [text,setText] = useState([])

const handleSubmit = (e) => {
  e.preventDefault()
  const paragraphs = data.slice(0, count)
  setText(paragraphs)
}
  return (
      <>
      
  <div className="container mt-5 d-flex justify-content-center align-items-center">
  <div className="input-group w-50">
    <input type="number" className="form-control" value={count} onChange={(e)=>setCount(e.target.value)} />
    <button className="btn btn-primary" onClick={handleSubmit}>Submit</button>
  </div>
</div>

    
      {text.map((paragraphs,index)=>{
        return (
                  <p key={index}>{paragraphs}</p>

        )
      })}
      </>
    )
}

export default App;
