import React, { useState } from 'react'
import  { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, incrementByAmount, decrementByAmount, reset } from './redux/features/counterSlice';

const App = () => {

  const dispatch = useDispatch();
  const counter = useSelector((state) => state.counter.value)

  const [Num, setNum] = useState(5);

  const handleNumChange = () => {
    setNum(5);
  }
  return (
    <div>
      <h1>{counter}</h1>
      <input type="number" value={Num} onChange={(e)=>setNum(e.target.value)} /><br />
      <button onClick={()=>dispatch(increment())}>Increment by 1</button>
      <button onClick={()=>dispatch(decrement())}>Decrement by 1</button>
      <button onClick={()=>dispatch(incrementByAmount(Number(Num)))}>Increment by Amount</button>
      <button onClick={()=>dispatch(decrementByAmount(Number(Num)))}>Decrement by Amount</button>
      <button onClick={()=>{
        dispatch(reset());
        handleNumChange();
        }}>Reset</button>

    </div>
  )
}

export default App
