import React, { useContext, useState } from 'react'
import { contextAPI } from '../Context'

const AddSongs = () => {


 let  initialSongData = {
     songName : '',
     songUrl : '',
     songSingers : '',
     songThumbnail : '',
     songMusicDirector : '',
 }
  let [song,setSong] = useState(initialSongData)
  let{
    songName ,
    songUrl ,
    songSingers ,
    songThumbnail,
    songMusicDirector,
  } = {song }

  let{albumSongs,setAlbumSongs,uploadOnCloudinary} = useContext(contextAPI)

  let handleChange = async(e) => {
    let {name,value,type} = e.target
    if(type == "file"){
      //! Handle input type file
     const uploadedFileURL = await uploadOnCloudinary (e)
     setSong({...song, [name] : uploadedFileURL }) 
    }else{
      //! Handle other  inputs  fields
     setSong({ ...song,[name]:value})
    }
  }
  let handleSubmit = (e) => {
   e.preventDefault()
   console.log(song);
   setAlbumSongs([...albumSongs , song])
  }
  
  return (

    
    <section className='bg-secondary w-[90%] p-10'>
      <h2 className='text-2xl text-accent underline underline-offset-4'>Add Song Details here...</h2>
      <form className='w-full grid grid-cols-3 gap-x-24 gap-y-20 mt-12' onSubmit={handleSubmit}>
        <article className='flex flex-col gap-2 text-lg'>
        <lable htmlFor= 'songname'>Song Name :</lable>
        <input name='songName' value={songName} id='songName'  onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1' />
        </article>
        <article className='flex flex-col gap-2 text-lg'>
        <lable htmlFor= 'songSingers'>Song Singers :</lable>
        <input name='songSingers' value={songSingers} id='songSingers'  onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1' />
        </article>
        <article className='flex flex-col gap-2 text-lg'>
        <lable htmlFor= 'songMusicDirector'>Song Music Director :</lable>
        <input name='songMusicDirector' value={songMusicDirector} id='songMusicDirector' onChange={handleChange}className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1' />
        </article>
        <article className='flex flex-col gap-2 text-lg'>
        <lable htmlFor= 'songThumbnail'>Song Thumbnail :</lable>
        <input type='file' name='songThumbnail'  id='songThumbnail'  onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1' />
        </article>
        <article className='flex flex-col gap-2 text-lg'>
        <lable htmlFor= 'songUrl'>Song Url :</lable>
        <input type='file' name='songUrl' id='songUrl'  onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1' />
        </article>

         <article className='flex justify-center py-2 '>
          <button className='px-10 text-2xl bg-accent text-primary font-extrabold tracking-wider font-serif rounded-xl'>Add Song</button>
         </article>
        
      </form>
    </section>
  )
}

export default AddSongs