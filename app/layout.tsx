import React, { FC, PropsWithChildren } from 'react'
import './ui/globals.css'
import { roboto } from './ui/fonts';
 const layout:FC<PropsWithChildren> = ({children}) => {
  return (
    
    <html>
        <body className={`${roboto.className}bg-gray-900 text-white min-h-screen`}>
            {children}
        </body>
    </html>
  )
}

export default layout;
