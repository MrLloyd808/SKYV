import { Menu } from 'lucide-react'

function NavBar() {
  return (
    <header className='p-5 makeflex'> 
      <h2 className='font-semibold'>SkyVantage</h2>
      <Menu className='cursor-pointer'/>
    </header>
  )
}

export default NavBar