import { Palette } from 'lucide-react'
import React from 'react'
import { useTheme } from '../utils/Store'

function DropDownTheme() {
  const ThemeNord = useTheme((state) => state.ThemeNord)
  const ThemeLuxury = useTheme((state) => state.ThemeLuxury)
  return (
    <section className='flex items-center justify-center mt-80 '>
        <div className="dropdown dropdown-top dropdown-center">
  <div tabIndex={0} role="button" className=" m-1 flex gap-2 font-semibold cursor-pointer hover:bg-neutral p-2 rounded"><Palette /> Change Theme</div>
  <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-xl">
    <h2 className='p-1'>Pick Theme</h2>
    <li  onClick={ThemeLuxury}><a>Dark</a></li>
    <li onClick={ThemeNord}><a>Light</a></li>
  </ul>
  </div> 
    </section>
    
  )
}

export default DropDownTheme