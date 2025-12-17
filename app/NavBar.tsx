"use client"
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import React from 'react'

const NavBar = () => { 
    const {status,data:session}=useSession()

  return (
      <div className='flex bg-gray-400 p-5' >
          <Link className=' mr-4' href='/'>Next.js</Link>
          <Link className=' mr-4' href='/admin'>Admin</Link>
      <Link className=' mr-4' href='/users'>Users</Link>
      
      {status === 'loading' &&  <span className="loading loading-spinner loading-md"></span>}
      {status === 'authenticated' &&
        <div>
        {session.user!.name}
         <Link href="/api/auth/signout" className='text-blue-100 ml-3' >sign out</Link> 
      </div>}
          {status==='unauthenticated'&&<Link className=' mr-4' href='/api/auth/signin'>Login</Link>}
    </div>
  )
}

export default NavBar