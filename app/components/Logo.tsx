import React from 'react'
import { FaReact } from 'react-icons/fa';
import { bebas } from '../ui/fonts';

const Logo = () => {
  return (
    <div
    className={`${bebas.className} flex flex-row items-center leading-1`}
  >
    <FaReact className="h-20 w-20 rotate-[15deg]"/>
    <p className="text-xl ml-3">boooooooooooooo</p>
  </div>
  )
}

export default Logo;