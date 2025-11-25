import React,{useState} from 'react';
import './App.css'



function App() {
  const [input,setInput]= useState("");
  const [isEven,setIsEven]=useState(null);
  const [isNum,setIsNum]=useState(null);
  const [checked,setChecked]=useState(false);



  const checkInput=()=>{
    setIsNum(null);
    setIsEven(null);
    setChecked(true);

    if(input==="" || input.trim()==="")
    {
      setIsNum(false);
      return;
    }

    if(isNaN(input))
    {
      setIsNum(false);
      return;
    }
    
    setIsNum(true);
    const num=Number(input);
    setIsEven(num%2===0);

  }

  return (
    <div className='container'>
      <h1>Even or Odd Checker</h1>
      <input 
      type="text"
      value={input}
      placeholder='Enter a number'
      name="number"
      onChange={(e)=>setInput(e.target.value)} />
      <div>
        <button className="btn" onClick={checkInput}>Check</button>
      </div>
      { checked && (
        isNum?(
          isEven?(
            <p>The number {input} is even!</p>
          ):(
            <p>Oops, {input} is odd!</p>
          )
        ):(
          <p>Not a valid number!</p>
        )
      )
      }
    </div>
  )
}

export default App
