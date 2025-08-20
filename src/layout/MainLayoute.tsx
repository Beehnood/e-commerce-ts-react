import React from 'react'
import Nav from '../components/Nav'
import Footer from '../components/Footer'


interface IMainLayout {
    children: React.ReactNode
}


function MainLayoute({children}: IMainLayout) {
  return (
    <div>
        <Nav/>
            {children}
        <Footer/>
    </div>
  )
}

export default MainLayoute