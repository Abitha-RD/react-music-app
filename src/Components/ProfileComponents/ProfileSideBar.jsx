import React from 'react'
import { NavLink } from 'react-router-dom'

const ProfileSideBar = () => {
  return (
    <section className='w-[16%] border-r-2 border-r-accent flex flex-col gap-4 items-center bg-primary pt-12'>
    <NavLink end to={'/profile'} className={'border w-[80%] py-3 rounded-md text-center text-lg font-semibold'}>profile</NavLink>
    <NavLink to={'updateProfile'} className={'border w-[80%] py-3 rounded-md text-center text-lg font-semibold'}>UpdateProfile</NavLink>
    <NavLink to={'updateProfilePhoto'} className={'border w-[80%] py-3 rounded-md text-center text-lg font-semibold'}>UpdateProfilePhoto</NavLink>
    <NavLink to={'updatePassword'} className={'border w-[80%] py-3 rounded-md text-center text-lg font-semibold'}>UpdatePassword</NavLink>
    <NavLink to={'deleteAccount'} className={'border w-[80%] py-3 rounded-md text-center text-lg font-semibold'}>DeleteAccount</NavLink>
    </section>
  )
}

export default ProfileSideBar