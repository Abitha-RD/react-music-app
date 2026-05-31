import React, { useContext } from 'react'
import { contextAPI } from '../../Context'
import { deleteUser } from 'firebase/auth'
import toast from 'react-hot-toast'

const DeleteAccount = () => {
  let {authUserData} = useContext(contextAPI)
    let handleDelete=async(e)=>{
      if (authUserData){
        await deleteUser(authUserData)//delete user from firebase
        toast.success('Account Deleted Successfully')
        toast.success('Come Back As Soon As Possible')
        toast.success('we are waiting for you')
      }
    }
  return (
    <section className='w-[30vw] py-16 rounded-2xl bg-secondary flex flex-col gap-4 items-center'>
        <p>Do you really want to delete your account ?</p>
        <button onClick={handleDelete} className='px-8 py-2 bg-accent rounded-md font-semibold text-lg text-black'>Yes</button>
    </section>
  )
}

export default DeleteAccount

