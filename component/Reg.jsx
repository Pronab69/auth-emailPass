import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from 'firebase/auth';
import React, { useState } from 'react';
import { Link } from 'react-router';
import { auth } from '../firebase.init';

import { FaEyeSlash } from "react-icons/fa";

const Reg = () => {
    

const [errormesg,seterrormsg]=useState("")
const [registerd,setregistered]=useState(false)


const register=(e)=>{

    
e.preventDefault()
const email = e.target.email.value
const pass=e.target.pass.value
const name=e.target.name.value
const photo=e.target.photo.value
 const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;

 seterrormsg("")
 
 if(emailRegex.test(email) === false)
 {
return seterrormsg("give a Valid Email") 

 }
 if(passwordRegex.test(pass) === false)
 {
return seterrormsg("Password must be at least 6 characters and contain at least one letter and one number") 

 }

createUserWithEmailAndPassword(auth, email, pass)
  .then((userCredential) => {
    
    const user = userCredential.user;
 
   sendEmailVerification(auth.currentUser)
  .then(() => {
    alert("we havesent you a verification email")
   setregistered(true)



  });

  updateProfile(auth.currentUser, {
  displayName: name, photoURL: photo
}).then(() => {
  // Profile updated!
  // ...
}).catch((error) => {
  // An error occurred
  // ...
});
    
  })
  .catch((error) => {
    
    const errorMessage = error.message;
    seterrormsg(errorMessage)
    setregistered(false)
  });


}
















    return (
        <div className="hero bg-base-200 min-h-screen">
 
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <form onSubmit={register} className="fieldset">
          <label className="label">Email</label>
          <input type="email" className="input" name='email' placeholder="Email" />
          <label className="label">Name</label>
          <input type="Text" className="input" name='name' placeholder="Email" />
          <label className="label">photo</label>
          <input type="text" className="input" name='photo' placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" name='pass' className="input" placeholder="Password" />
        
          <button className="btn btn-neutral mt-4">Register</button>
        </form>
        <p>already have an account <Link to={"/login"} className='text-blue-700 underline'>Login</Link></p>
        {registerd?<p className='text-green-600'>succesfully loggedin</p>:   <p className='text-red-500'> {errormesg}</p>}
     
       
      </div>
    </div>
  </div>

    );
};

export default Reg;