import React,{useState} from 'react'
import Header from "./components/Header"
import UserInput from "./components/UserInput"
import Results from './components/Results';
function App() {
  const [userInput,setUserInput] = useState({
          initialInvestment:1000,
          annualInvestment:1200,
          expectedReturn:6,
          duration:10,
      });
  function handleChange(inputIdentifier,newValue){
        setUserInput(prevInput => {
            return {...prevInput,
            [inputIdentifier]: +newValue
    }})
    }
  const isInputValid = userInput.duration > 1;
  return (
    
    <>
    <Header />
    <UserInput onChange={handleChange} userInput={userInput}/>
    {!isInputValid && <p className='center'>Please enter duration greater than 1
      </p>}
    {isInputValid && <Results userInputs={userInput} /> }

    </>
  )
}

export default App
