import React, { useContext, useState } from 'react'
import { contextAPI } from '../Context'
import { addDoc, collection } from 'firebase/firestore'
import { __DB } from '../../Backend/Firebase'
import toast from 'react-hot-toast'

const AddAlbum = () => {

    let initialAlbumData = {
        albumName:'',
        albumLanguage:'',
        albumType:'',
        albumThumbnail:'',
        albumReleaseDate:'',
        albumDescription:'',
        albumActors:'',
    }
    
    let [albumData,setAlbumData] = useState(initialAlbumData)
    
    let {
        albumName,
        albumLanguage,
        albumType,
        albumThumbnail,
        albumReleaseDate,
        albumDescription,
        albumActors
    } = {albumData}

    let {uploadOnCloudinary,albumSongs} = useContext(contextAPI)

    let handleChange = async(e) =>{
        let {name,value,type} = e.target
        if(type=='file'){
            toast("Loading..",{icon:"⌛"})
            const uploadedFileUrl = await uploadOnCloudinary(e)
            setAlbumData({...albumData,[name]:uploadedFileUrl})
            toast.success("File Added successfullt..")

        }
        else{
            setAlbumData({...albumData,[name]:value})
        }
    }

    let handleSubmit = async(e) =>{
        e.preventDefault()
        if (albumSongs.length>0){
            let payload={...albumData,allSongsData:[...albumSongs]}
            console.log("payload in album",payload);
            try{
                let albumCollection = collection(__DB,"albumData")
                await addDoc(albumCollection,payload)
                setAlbumData(initialAlbumData)
                toast.success("Album is added successfully !")
            }
            catch(error){
                console.error(error);
            }
        }
        else{
            toast.error("Add atleast one song !")
        }
    }

  return (
    <section className='bg-secondary w-[90%] p-10 '>
        <h2 className='underline underline-offset-4 text-2xl text-accent' >Add Album Details here...</h2>
        <form onSubmit={handleSubmit} className='grid grid-cols-3 w-full gap-x-24 gap-y-20 mt-12' >
            
            {/* albumName */}
            <article className='flex flex-col gap-2 text-lg' >
                <label htmlFor='albumName'>Album Name</label>
                <input id='albumName' name='albumName' value={albumName} onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1'  />
            </article>

            {/* albumLanguage */}
            <article className='flex flex-col gap-2 text-lg' >
                <label htmlFor='albumLanguage'>Album Language</label>
                <input id='albumLanguage' name='albumLanguage' value={albumLanguage} onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1'  />
            </article>

            {/* albumType */}
            <article className='flex flex-col gap-2 text-lg' >
                <label htmlFor='albumType'>Album Type</label>
                <input id='albumType' name='albumType' value={albumType} onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1'  />
            </article>

            {/* albumThumbnail */}
            <article className='flex flex-col gap-2 text-lg' >
                <label htmlFor='albumThumbnail'>Album Thumbnail</label>
                <input type='file' id='albumThumbnail' name='albumThumbnail' onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1'  />
            </article>

            {/* albumReleaseDate */}
            <article className='flex flex-col gap-2 text-lg' >
                <label htmlFor='albumReleaseDate'>Album Release Date</label>
                <input type='date' id='albumReleaseDate' name='albumReleaseDate' value={albumReleaseDate} onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1'  />
            </article>


            {/* albumActors */}
            <article className='flex flex-col gap-2 text-lg' >
                <label htmlFor='albumActors'>Album Actors</label>
                <input id='albumActors' name='albumActors' value={albumActors} onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1'  />
            </article>

            {/* albumDescription */}
            <article className='flex flex-col col-span-2 gap-2 text-lg' >
                <label htmlFor='albumDescription'>Album Description - 20 words*</label>
                <input id='albumDescription' name='albumDescription' value={albumDescription} onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1'  />
            </article>

            <article className='flex justify-center py-2 ' >
                <button className='text-2xl px-10 bg-accent text-primary font-extrabold tracking-wider font-serif rounded-xl'>Add Album</button>
            </article>
        </form>
    </section>
  )
}

export default AddAlbum