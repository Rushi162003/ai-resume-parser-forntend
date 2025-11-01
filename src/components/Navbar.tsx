import React from 'react'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { BellIcon, UserIcon } from 'lucide-react'

const Navbar = () => {
    return (
        <div className='bg-[hsl(0,0%,95%)] text-[hsl(0,0%,5%)] h-16 p-4 grid grid-cols-[2fr_1fr] items-center'>
            <div>
                <h1>Navbar</h1>
            </div>
            <div className='flex items-center justify-between'>
                <div>
                    <Input type='search' placeholder='Search' className='w-96 rounded-full' />
                </div>
                <div className='flex items-center gap-4'>
                    <span className='cursor-pointer bg-[hsl(0,0%,90%)] p-2 rounded-full'><BellIcon size={20} /></span>
                    <span className='cursor-pointer bg-[hsl(0,0%,90%)] p-2 rounded-full'><UserIcon size={20} /></span>
                </div>
            </div>
        </div>
    )
}

export default Navbar