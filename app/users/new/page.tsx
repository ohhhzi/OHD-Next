'use client'
import { useRouter } from 'next/navigation'
import React from 'react'

const Paaage = () => {
  const router=useRouter()
  return (
    <button className='btn btn-primary' onClick={()=>router.push('/users')}>back</button>
  )
}

export default Paaage