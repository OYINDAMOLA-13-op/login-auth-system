import React, { useState } from 'react'
import './App.css'

const App = () => {

const [login, setLogin] = useState(true)
const [regEmail, setRegEmail] = useState("")
const [regPassword, setRegPassword] = useState("")
const [ logEmail, SetLogEmail] = useState("")
const [logPassword, SetPassword] = useState("")

// function that handles how the user credentials are regsitered 
// if the user credentials are empty we display an alert message
// if the user credentails are filled up, then we  first send it to the index.js in json format , 
//  and  which our database is on our aleady declared server in our index.js . we then await our response in text format and then



const handleRegister = async () =>{
  if(regEmail.length === 0 || regPassword.length === 0){
    alert("Login credentials Required")
  }
  
  else
  {
         try{
             const response = await fetch('http://localhost:8000/register', {
             method: 'POST', 
              headers: {
                'Content-type': 'application/json'
              }, 
              body: JSON.stringify({regEmail, regPassword})

             })
             const res = await response.text()
             setRegEmail('')
             setRegPassword('')
             alert(res)
         }
         catch(error){
   alert("An Error Occured")
    console.log(error)
         }
  }
}


// login

 const handleLogin = async() =>{
 if(logEmail.length === 0 || logPassword.length === 0){
        alert("All Input Field Are Required")
      
 } else{

  try{
      const response = await fetch('http://localhost:8000/login', {
       method:'POST', 
       headers:{
        'Content-type': 'application/json'
       },
       body: JSON.stringify({logEmail, logPassword})
      })
      const res =  await response.text()
      alert(res)
  }

  catch(error){
    alert("An error occured")
       console.log(error)
  }
 }


 }
  return (
<>
<div className='container'>
<div className={`form_box ${login ? 'login-mode' : 'register-mode'}`}>
    <h2>{login ? 'Login': 'Register'}</h2>
    {
      login?
      <>
  <input type='text' placeholder='enter Email' value={logEmail} onChange={(e) => SetLogEmail(e.target.value)}/>

    <input type='password' placeholder='enter Password' value={logPassword} onChange={(e) =>SetPassword(e.target.value)}/>
    <button onClick={handleLogin}>Login</button>
    <p className='toggle-btn'>
        Don't Have An Account? <span onClick={()=>{
          setLogin(false)
        }}> Register</span>
    </p>
      </>
      :
      <>
    <input type='text' placeholder='enter Email' value={regEmail} onChange={(e) => setRegEmail(e.target.value)}/>
    <input type='password' placeholder='enter Password' value={regPassword} onChange={(e) =>setRegPassword(e.target.value)}/>
    <button onClick={handleRegister}>Register</button>
    <p className='toggle-btn'>
    Already Have An Account? <span onClick={()=>{
    setLogin(true)
    }}> Login</span>
    </p>

      </>
    }
  

  </div>
</div>


</>
  )
}

export default App
