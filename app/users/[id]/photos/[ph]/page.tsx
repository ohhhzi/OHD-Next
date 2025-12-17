import React from 'react'

interface Props{
  params: { id: number; ph:number}
}

const photo = ({ params: {id,ph} }:Props) => {
  return (
    <div>photo {id} {ph}</div>
  )
}

export default photo