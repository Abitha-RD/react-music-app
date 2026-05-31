import React, { useState } from 'react'

import { sendPasswordResetEmail } from 'firebase/auth'
import { __AUTH } from '../../Backend/FireBase'
import { NavLink, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const ForgotPassword = () => {
    let [email,setEmail]=useState('')
    let handleChange=(event)=>{
        setEmail(event.target.value)
    }

    let navigate = useNavigate()

    let handleSubmit=async (event)=>{
        event.preventDefault()
        console.log(email);
      await  sendPasswordResetEmail(__AUTH,email)
      navigate('/login')
      toast.success('link has been sent')
    }
  return (
    <section className='w-full h-[90vh] flex justify-center items-center bg-primary'>
        <form 
        onSubmit={handleSubmit}
        className='px-12 py-12 flex flex-col gap-6 border-1 rounded-md bg-secondary shadow-blackAndGray'>
            <h2 className='text-center text-2xl font-bold'>
                No Issues, if u forgot your password
            </h2>

            <article className='flex flex-col gap-3'>
                <label htmlFor='email'>Registered Email:</label>
                <input type='email' id='email' name='email'value={email} onChange={handleChange}
                    className='border-1 rounded-sm pl-1 py-1 '/>
                    <NavLink to={'/login'} className={'hover:underline hover:underline-offset-2'}>continue with login</NavLink>
            </article>

            <button className='py-1 rounded-md  text-primary text-xl  bg-accent font-semibold '>
                Submit
            </button>

        </form>
    </section>
  )
}

export default ForgotPassword