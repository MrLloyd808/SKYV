import { X } from 'lucide-react'
import { Navigation } from '../utils/index.js'

function SideBar() {
  return (
    <nav className='h-screen w-full'>
        <section className='makeflex'>
            <h3>LOGO</h3>
            

            
        </section>
        <ul>
                {Navigation.map((lis) => (<li key={lis.id}>{lis.name}</li>))}
            </ul>
    </nav>
  )
}

export default SideBar