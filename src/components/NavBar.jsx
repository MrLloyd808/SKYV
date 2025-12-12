import { Menu } from 'lucide-react'
import { useSideBar } from '../utils/Store'

function NavBar() {
    const Show = useSideBar((state) => state.Show )
  return (
    <header className='p-5 makeflex w-full'> 
      <h2 className='font-semibold'>SkyVantage</h2>
      <Menu className='cursor-pointer md:hidden' onClick={Show}/>
    </header>
  )
}

export default NavBar