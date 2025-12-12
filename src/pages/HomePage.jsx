import React from 'react'
import NavBar from '../components/NavBar'
import SideBar from '../components/SideBar'
import { useTheme } from '../utils/Store'

function HomePage() {
    const mode = useTheme((state) => state.mode)
  return (
    <main data-theme={mode} className='h-screen md:flex'>
        <SideBar />
        <section className='w-full h-screen flex flex-col'>
     <NavBar />
     <div className='w-full h-screen p-4'>

      

     </div>
    </section>
    
    </main>
    
  )
}

export default HomePage