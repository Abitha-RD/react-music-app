import React from 'react'
import { NavLink } from 'react-router-dom'

const AdminSideBar = () => {
  return (
    <section className='w-[16%] border-r border-r-accent flex flex-col gap-4 items-center bg-primary pt-12'>
        <NavLink to='/addAlbum' className={'border h-fit w-[80%] py-2 rounded-md text-center text-lg  font-semibold'}>AddAlbum</NavLink>
    </section>
  )
}

export default AdminSideBar