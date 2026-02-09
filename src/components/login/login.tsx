import React, { useRef } from 'react'

const Login = () => {
    const email = useRef(null)
    const password = useRef(null)
      email.current
      password.current
    const handleSubmit = (e:any) => {
    e.preventDefault(); 
    console.log(email.current.value,password.current.value);
  };
  const newwmail = localStorage.getItem("Email")
  const newpass = localStorage.getItem("Pass")

  if(email === newwmail){
    
  }


  return (
    <div>
      <h1>Login</h1>
        <form>
            <input type="text" ref={email} placeholder='email'/>
            <input type="text" ref={password} placeholder='password'/>
            <button onClick={handleSubmit}>submit</button>
        </form>
    </div>
  )
}

export default Login