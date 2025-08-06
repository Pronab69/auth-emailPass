import React, { useRef, useState } from 'react';
import { Link } from 'react-router';
import {  sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";

import { auth } from '../firebase.init';
import { GoogleAuthProvider } from "firebase/auth";

const provider = new GoogleAuthProvider();
const Login = () => {

    const [msg,setmsg]=useState("")
    const [logg,setlogg]=useState(false)
const emailref=useRef()

const [show,setshow]=useState(false)

const logins =(e)=>{

    e.preventDefault()
const email = e.target.email.value
const pass=e.target.pass.value
 const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const terms=e.target.terms.checked
setmsg("")
setlogg(false)
 if(emailRegex.test(email) === false)
 {
return setmsg("give a valid email")

 }

if(!terms){

return setmsg("pls agree with terms")
}
 signInWithEmailAndPassword(auth, email, pass)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    if(user.emailVerified===false)
{
return setmsg("plese verify your email")
}
else{
    setlogg(true)
}
console.log(user);
    
    // ...
  })
  .catch((error) => {
    
    const errorMessage = error.message;
    setmsg(errorMessage)
  });


}



const foregtpass =()=>{

    sendPasswordResetEmail(auth, emailref.current.value)
  .then(() => {
   setmsg("a email has been sent to reset password")
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    // ..
   
  });
}

const logwithg=()=>{
signInWithPopup(auth, provider)
  .then((result) => {

 setlogg(true)
 console.log(result)
  }).catch((error) => {
   
    const errorMessage = error.message;

    setmsg(errorMessage)
  });
}




    return (
       <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <div className="text-center lg:text-left">
      <h1 className="text-5xl font-bold">Login now!</h1>
      <p className="py-6">
        Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
        quasi. In deleniti eaque aut repudiandae et a id nisi.
      </p>
    </div>
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <form onSubmit={logins} className="fieldset">
          <label className="label">Email</label>
          <input ref={emailref} type="email" name='email' className="input" placeholder="Email" />
          <label className="label">Password</label>

          <div> <input type={show?"text":"password"}  name='pass' className="input relative" placeholder="Password" />
          <p onClick={()=>setshow(!show)} className='absolute right-8 btn'>  {show?<FaEyeSlash />:<FaEye />}</p></div>
         
          <div><a onClick={foregtpass} className="link link-hover">Forgot password?</a></div>
          <fieldset className="fieldset bg-base-100 border-base-300 rounded-box w-64 border p-4">

  <label className="label">
    <input type="checkbox"  name='terms'  className="checkbox" />
    i am agreed to terms and conditions
  </label>
</fieldset>
          <button className="btn btn-neutral mt-4">Login</button>
        </form>
        <button onClick={logwithg}>login with google</button>
       {logg?<p className='text-green-600'>success</p>: <p className='text-red-600'>{msg}</p>}
        <p>New here ?<Link className='text-blue-700' to={"/"}>Register</Link></p>
      </div>
    </div>
  </div>
</div>
    );
};

export default Login;