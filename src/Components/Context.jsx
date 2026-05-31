import { onAuthStateChanged, signOut } from 'firebase/auth'
import React, { createContext, useEffect, useState } from 'react'
import { __AUTH, __DB } from '../Backend/Firebase'
import { collection, doc, getDocs, onSnapshot } from 'firebase/firestore'
import toast from 'react-hot-toast'

export let contextAPI = createContext()

const Context = (props) => {
    // ? why : we are creating this state for storing the userInfo provided by the onAuthStateChange methods.
    let [authUserData, setAuthUserData] = useState(null)
    console.log(authUserData)

    let [allAlbums, setAllAlbums] = useState([])
    console.log("this is the all albums data : " , allAlbums)

    let [albumSongs, setAlbumSongs] = useState([])
    let uploadOnCloudinary = async (e) => {
        let file = e.target.files[0]
        let formData = new FormData()
        formData.append("file", file);
        formData.append("upload_preset", "musicWebsite")
        formData.append("cloud_name", "dzadwital")
        try {
            let cloudinaryResponse = await fetch("https://api.cloudinary.com/v1_1/dzadwital/upload", {
                method: "POST",
                body: formData
            })
            let cloudinaryData = await cloudinaryResponse.json()
            return cloudinaryData.secure_url;
        } catch (error) {
            console.error(error)
        }
    }

    let uid = authUserData?.uid || ""  //! because initial value of the authUserData is null  , this is the safe fallback

    let [authProfileData, setAuthProfileData] = useState(null)
    console.log("profileData", authProfileData)
    let fetchProfileData = () => {
        return (
            onSnapshot(
                // ! 1st argument
                doc(__DB, "user_Profile", uid),
                // ! 2nd argument4e
                data => {
                    setAuthProfileData(data.data())
                }
            )
        )
    }
    useEffect(() => {
        if (!uid) return;
        fetchProfileData()
    }, [uid])



    let handleLogOut = (e) => {
        signOut(__AUTH)
        console.log("logout")
        toast.success("logged Out Successfully")
    }


    // ! data from the db ❌ : updated data ❌ : real time updated data ✅
    let getUpdatedData = onAuthStateChanged(__AUTH, (userInfo) => {
        if (userInfo?.emailVerified === true) {
            setAuthUserData(userInfo)
            window.localStorage.setItem('TOKEN', userInfo.accessToken)
        } else {
            setAuthUserData(null)
            window.localStorage.removeItem('TOKEN')
        }
    })
    useEffect(() => {
        return () => getUpdatedData()
    }, [])


    let fetchAllAlbums = async () => {
        const albumCollections = collection(__DB, 'albumData')
        const getAlbumDocs = await getDocs(albumCollections)
        const payload = getAlbumDocs.docs.map(
            album => {
                return { ...album.data(), id: album.id }
            }
        )
        setAllAlbums([...allAlbums, ...payload])
    }

    useEffect(()=>{
        fetchAllAlbums()
    } , [])
    return (
        <contextAPI.Provider value={{ authUserData, handleLogOut, authProfileData, albumSongs, setAlbumSongs, uploadOnCloudinary , allAlbums }}>
            {props.children}
        </contextAPI.Provider>
    )
}

export default Context