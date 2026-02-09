import React, { useRef } from 'react'

const Signup = () => {
    const email = useRef(null)
    const password = useRef(null)
      email.current
      password.current
    const handleSubmit = (e:any) => {
        e.preventDefault(); 
        console.log(email.current.value,password.current.value);
    if(email && password === null){
        console.log('no email')
    }
    else{
        
    localStorage.setItem("Email", email.current.value);
    localStorage.setItem("Pass", password.current.value);
    }
  };

  return (
    <div>
        <h1>Signup</h1>
        <form>
           <input type="text" placeholder='email' ref={email}/>
           <input type="text" placeholder='password' ref={password}/>
           <button onClick={handleSubmit}>submit</button>
        </form>
    </div>
  )
}

export default Signup