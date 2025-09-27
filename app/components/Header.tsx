import React from 'react'
import { FaReact } from 'react-icons/fa'
import { bebas } from '../ui/fonts'
import Logo from './Logo'

const Header = () => {
    return (
        <header className='bg-slate-800'>
    <div className="shrink-0 items-end md:h-52 p-10 w-full mx-auto">
        <Logo />
      </div>
      </header>
  )
}

export default Header;
