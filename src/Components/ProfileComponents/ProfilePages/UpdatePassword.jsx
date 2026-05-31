import React, { useState } from 'react'
import { contextAPI } from '../../Context'
import { updatePassword } from 'firebase/auth'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { useContext } from 'react'

const UpdatePassword = () => {
    let [newPassword,setNewPassword]=useState('')
    let{authUserData}=useContext(contextAPI)
    let navigate=useNavigate()

    let handleSubmit=async(e)=>{
        e.preventDefault()
        if(newPassword.trim()){
            try{
                await updatePassword(authUserData,newPassword)
                setNewPassword('')
                navigate('/profile')
                toast.success('password is updated successfully')
            }catch(error){
                console.log('error',error);
            }
        }
        else{
            toast.error('Enter Valid Email')
        }
    }
  return (
    <section className='w-full h-[90vh] flex justify-center items-center bg-primary text-light'>
        <form onSubmit={handleSubmit} className='w-[30vw] bg-secondary flex flex-col items-center justify-center gap-6 px-10 py-8 '>
        <h2 className='font-bold text-2xl mb-4'>Update your Password</h2>
            <input name={'password'} value={newPassword} type={'password'} onChange={(e)=>setNewPassword(e.target.value)} className='border rounded-md pl-1 py-1 w-[80%]'/>
            <button className='px-8 py-2 bg-accent rounded-md font-semibold text-lg text-black'>Update</button>
        </form>
    </section>
  )
}

export default UpdatePassword