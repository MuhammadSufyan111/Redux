import React, { useContext, useEffect } from 'react'
import { Inputcontext } from '../context/context'
import { Fetchposts } from '../redux/productslice'
import { useDispatch, useSelector } from 'react-redux'


const Home = () => {
    let dispatch=useDispatch()
    let {posts,loading,error}=useSelector((state)=>state.posts)
    useEffect(()=>{
        dispatch(Fetchposts())
    },[dispatch])

    console.log(posts);




    async function getPosts() {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/users');
            const d1 = await response.json();  // Convert to JSON
            console.log(d1); // Display data in console
        } catch (error) {
            console.log('Error:', error);
        }
    }


    return (
        <div>

            <h1>Home</h1>
            {/* <input type="text" value={data} onChange={(e) => setdata(e.target.value)} /> */}

        </div>
    )
}

export default Home