
import {useDispatch , useSelector } from 'react-redux'
import './App.css'
import { useState } from 'react' 
import { increment, decrement ,reset,incrementByAmount} from './feature/counter/counterSlice'

function App() {

  const [amount, setAmount] = useState(0);
  const count =useSelector((state) => state.counter.value)
  const dispatch = useDispatch();

  function handleIncrementClick() {
    dispatch(increment());
  }
  function handleDecrementClick() {
    dispatch(decrement());
  }
  function handleResetClick() {
    dispatch(reset());
  }
  function handleIncAmountClick() {
    dispatch(incrementByAmount(amount));
  }

  return (
    <div className='container'>
    <button onClick={handleIncrementClick}>+</button>
    <p> Count: {count}</p>
    <button onClick={handleDecrementClick}>-</button>
    <br />
    <br />
    <button onClick={handleResetClick}>Reset</button>
     <input
       type="number"
       value={amount}
       onChange={(e) => setAmount(Number(e.target.value))}
     />
     <br />
    <br />
    <button onClick={handleIncAmountClick}> Inc By Ammount</button>
    </div>
  )
}

export default App
