import React, { createContext } from 'react'

export let contextDemo = createContext()
const DemoContext = (props) => {
    let age = 16
  return (
    <contextDemo.Provider value={{age}}>
        {props.children}
    </contextDemo.Provider>
  )
}

export default DemoContext