import React from 'react'


interface IContainer {
    children: React.ReactNode
}


function Container( {children}: IContainer) {

  return (
    <div className='container w-full mx-auto min-h-screen'>
        {children}
    </div>
  )
}

export default Container