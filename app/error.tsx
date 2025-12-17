'use client'
import React from 'react'

interface Props{
    error: Error;
    retry:()=>void
}

const error = ({ error ,retry}: Props) => {
    console.log(error);
    
    return (
      <>
      <div>An unexpected error has occured</div>
      <button className='btn' onClick={()=>retry()}>RETRY</button>
      </>
      
  )
}

export default error