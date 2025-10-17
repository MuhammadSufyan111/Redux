import React, { useContext } from 'react'
import { Inputcontext } from '../context/context'

const About = () => {
    let { data, setdata } = useContext(Inputcontext)
    return (
        <div><h2>About</h2>
            <p>This is from Home: {data}</p></div>
    )
}

export default About