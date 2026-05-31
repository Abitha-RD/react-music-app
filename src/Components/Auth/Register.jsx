import React, { useState } from 'react'
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { createUserWithEmailAndPassword,sendEmailVerification} from 'firebase/auth';
import { __AUTH } from '../../Backend/FireBase';
import { useNavigate } from 'react-router-dom';
import { updateProfile } from 'firebase/auth';
import toast from 'react-hot-toast';




const Register = () => {
  let intialRegisteredUserDetails={
    username:'',
    email:'',
    password:'',
    confirmPassword:''
  }

  //! step-02 :create a state 
  let [registerFormData,setRegisterFormData]=useState(intialRegisteredUserDetails)
  let [eyeIconVisibility,setEyeIconVisibility]=useState(false)
  let [eyeIconVisibilityConfirmPassword,setEyeIconVisibilityConfirmPassword]=useState(false)

  let handleEyeIconVisibility=(event)=>{
    setEyeIconVisibility (!eyeIconVisibility)
  }
  
  let handleEyeIconVisibilityConfirmPassword=(event)=>{
    setEyeIconVisibilityConfirmPassword(!eyeIconVisibilityConfirmPassword)
  }

  //!destructuring
  let {username,email,password,confirmPassword}=registerFormData

  //! Step-03:link input with state {add the value attribute in the input field with the same keyname of the registerFormData} and provide name attribute in the input fields with the same keyname of the registerFormData as a value of the name of attribute
  
  //! attach the onChange function in all the input field && make a handlechange function 

  let handleChange=(event)=>{
    let {name,value}= event.target
    setRegisterFormData({...registerFormData,[name]:value})
  }

  let navigate=useNavigate()


  //! handleSubmit attach and create 
  let handleSubmit= async (event)=>{
    event.preventDefault()
    console.log(registerFormData);
    setRegisterFormData(intialRegisteredUserDetails)
  
  //! what we want ?:create user with email and password
  //todo: answer=> createUserEmailAnd Password , this is the method provided by the firebase 

  let userData = await
  createUserWithEmailAndPassword(__AUTH, email, password)
  console.log(userData.user);

  await updateProfile(userData.user,{
    displayName:username,
    photoURL:'src/Components/ProfileComponents/ProfilePages/image01.png'
  })

  await sendEmailVerification (userData.user)
  navigate('/login')
  toast.success("Registered successfully")
}
  return (
    <section className='w-full bg-primary h-[90vh]  flex justify-center items-center'>

    <form  onSubmit={handleSubmit} className='shadow-blackAndGray px-12 rounded-md bg-secondary flex flex-col gap-6 w-[30vw] h-[70vh]  justify-center'>

    <h2 className='text-3xl font-bold'>Register Form</h2>
      <article className=' flex flex-col gap-2'>
        <label htmlFor='username'>UserName</label>
        <input id='username' name='username' value={username} className='border-1 py-1 pl-1 rounded-md ' onChange ={handleChange}/>
      </article>

      <article className=' flex flex-col gap-2'>
        <label htmlFor='email'>Email</label>
        <input id='email' type='email' name='email' value={email} className='border-1 py-1 pl-1 rounded-md ' onChange ={handleChange}/>
      </article>

      <article className=' flex flex-col gap-2'>
        <label htmlFor='password'>Password</label>
        <section className=' border-1 flex gap-2  justify-between items-center rounded-md px-2'>
        <input id='password' type=
        {
            eyeIconVisibility==true?'text':'password'
        }  name='password' value={password} className='outline-0 py-1 pl-1 rounded-md w-[90%]' onChange ={handleChange}/>
        
        <span onClick={handleEyeIconVisibility}>
          {
            eyeIconVisibility==true?<FaEye />:<FaEyeSlash />
          }
        </span>
        </section>
      </article>

      <article className=' flex flex-col gap-2'>
        <label htmlFor='confirmPassword'>ConfirmPassword</label>
        <section className=' border-1 flex gap-2  justify-between items-center rounded-md px-2'>
        <input id='confirmPassword'  type= 
        {
            eyeIconVisibilityConfirmPassword==true?'text':'password'
        } name='confirmPassword' value={confirmPassword} className='outline-0 py-1 pl-1 w-[90%] rounded-md ' onChange ={handleChange}/>
      <span onClick={handleEyeIconVisibilityConfirmPassword}>
          {
            eyeIconVisibilityConfirmPassword==true?<FaEye />:<FaEyeSlash />
          }
        </span>
        </section>
      </article>

      <button className='py-1 rounded-md bg-accent font-semibold text-primary text-xl ' onChange={handleChange}>Register</button>
      
    </form>

    </section>
  )
}

export default Register