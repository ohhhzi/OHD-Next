import { Body, Container, Html, Link, Preview,Text, Tailwind } from '@react-email/components'
import React, { CSSProperties } from 'react'


const WelcomeTemplate = ({name}:{name:string}) => {
  return (
      <>
          <Html>  
        <Preview>Welcome board</Preview>
        <Tailwind>
          <Body  >
                  <Container>
                      <Text className='text-3xl'>Hello {name}</Text>
                      <Link href='https://codewithmosh.com'>https://codeOhd.com</Link>
                </Container>
              </Body>
        </Tailwind>
              
      </Html>
      </>
  )
}


export default WelcomeTemplate