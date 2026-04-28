import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
//import './App.css'
import Form from './components/Form.jsx';
import Display from './components/Display.jsx';


function App() {
  const [userInput, setUserInput] = useState(null);
   function handleInput(event){
     setUserInput(event.target.value);   
  }
 return (
    <>
     <Form userInput={userInput} setUserInput={handleInput}/>
     <Display userInput={userInput}/>
    </>
  )
}

export default App
