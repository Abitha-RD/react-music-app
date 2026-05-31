import React, { useContext } from 'react'
import { FaEdit } from "react-icons/fa";
import {contextAPI} from '../../Context'
import { TbPhotoEdit } from "react-icons/tb";
import { NavLink } from 'react-router-dom';

const Profile = () => {
  let {authUserData,authProfileData}=useContext(contextAPI)
  // console.log(authUserData);
  console.log("authProfileData in profile",authProfileData);
  return (
    <section className='bg-secondary shadow-blackAndGray w-[40%] h-[70vh] rounded md overflow-hidden'>
      <header className='w-full h-[22vh] flex gap-6 items-center bg-accent text-primary pl-4 shadow-blackAndBlue relative'>
      <NavLink to='/profile/updateProfile' className='absolute right-3 top-3 text-2xl'><FaEdit /></NavLink>

      <article className='relative'>
      <span className='absolute right-0 top-3 text-2xl px-1 py-1 bg-white rounded-full'><TbPhotoEdit /></span>
      <img src={authUserData?.photoURL} alt='userProfile image' className='w-[8rem] h-[8rem] rounded-full border-primary border'/>
      </article>

      
      <aside>
        <h2 className='text-3xl font-semibold'>{authUserData?.displayName}</h2>
        <p>{authUserData.email}</p>
      </aside>
      </header>

      <article className='min-h-[42vh] relative px-8 flex flex-col justify-center items-center gap-4'>
      {
        authProfileData?
        <article className='w-full h-full grid grid-cols-2 gap-10 pt-8'>
        <section className='pl-5 py-3 text-white border border-accent rounded-xl'>
          <p>Full Name:</p>
          <p>{authProfileData?.fullName}</p>
        </section>

        <section className='pl-5 py-3 text-white border border-accent rounded-xl'>
        <p>Age:</p>
          <p>{authProfileData?.age}</p>
        </section>

        <section className='pl-5 py-3 text-white border border-accent rounded-xl'>
        <p>Dob:</p>
          <p>{authProfileData?.dob}</p>
        </section>
        <section className='pl-5 py-3 text-white border border-accent rounded-xl'>
        <p>state:</p>
          <p>{authProfileData?.state}</p>
        </section>
        <section className='pl-5 py-3 text-white border border-accent rounded-xl'>
        <p>city:</p>
          <p>{authProfileData?.city}</p>
        </section>
        <section className='pl-5 py-3 text-white border border-accent rounded-xl'>
        <p>native language:</p>
          <p>{authProfileData?.language}</p>
        </section>
        
       </article>:
       <>
       <img src={'https://res.cloudinary.com/dzadwital/image/upload/v1743492051/Profile404_jotkqe.png'} alt='404 profile data not found' className='w-1/2'/>
       <p className='text-lg font-semibold'>Profile Data is not Found</p>
       </>
      }
        
        
      </article>
    </section>
  )
}

export default Profile