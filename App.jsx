import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect} from 'react';

function App() {
  
  return(
    <>

    <div className="formbox">

    <h1>Login Page</h1>
<section>
    <label>Name: </label>
    <input type="text" placeholder='Enter your name' />
</section>
       
<section>
    <label>Email:</label>
    <input type='email' placeholder='Enter  your email'/>
</section>
    </div>


</>

  )


}

export default App
