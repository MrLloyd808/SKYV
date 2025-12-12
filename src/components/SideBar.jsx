import { X } from 'lucide-react'
import { Navigation } from '../utils'
import DropDownTheme from './DropDownTheme'
import { useSideBar } from '../utils/Store'

function SideBar() {
    const isHidden = useSideBar((state) => state.isHidden)
    const Hide = useSideBar((state) => state.Hide)
  return (
    <nav className={`h-screen fixed md:static top-0 bg-secondary w-100 min-w-95 max-w-[500px] transition ${isHidden ? "-translate-x-130" : "translate-x-0"} md:translate-x-0`}>
        <section className='makeflex p-4'>
            <h3 className='cursor-pointer font-semibold'>
                LOGO
            </h3>

            <X className='cursor-pointer md:hidden' onClick={Hide}/>
        </section>
        <ul className='flex items-center justify-center flex-col text-center mt-20'>
            {Navigation.map(li => <li key={li.id} className='hover:bg-neutral font-semibold uppercase w-60 p-1 rounded'>{li.name}</li>)}
        </ul>
        
        <DropDownTheme /> 
    </nav>
  )
}

export default SideBar