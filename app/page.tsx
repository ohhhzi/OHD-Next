'use client'
// import { getServerSession } from "next-auth";
// import { authOptions } from "./api/auth/[...nextauth]/route";
// import Image from "next/image";
// import Reze from "@/public/image/5ab2dc8bbc2217c7b3f4863cff54cb3e49d907a7.jpg_672w_378h_1c_!web-search-common-cover.avif"
import { useState } from "react";
import dynamic from "next/dynamic";
import _ from 'lodash' 

// const HeavyComponent = dynamic(() => import('./component/HeavyComponent'),
// {loading:()=><span className="loading loading-spinner loading-md"></span>}
// )
export default function Home() { 
const [isVisible,setVisible]=useState(false)
  // const session = await getServerSession(authOptions)
 
  return (
    <main>
      <>
        <div>Hello!</div>
        {/* <div>Hello {session&&<span>{session.user!.name}</span> }</div> */}
        <button onClick={() => {
           
          const user = [
          { name: 'a'},
          { name: 'b'},
          { name: 'c'},
          ]
          const sorted=_.orderBy(user,'name')
        console.log(sorted);
        
        }} className="btn btn-primary">Show </button>
        {/* <Image src={Reze} alt="Reze" width={300} height={170} quality={100} priority></Image> */}
        {/* fill style={{objectFit:'cover' }} 放满页面 */}
        {/* fill style={{objectFit:'cover' sizes="100vw"视口宽度100% }} 放满页面 */}
        {/* fill style={{objectFit:'cover' sizes="(max-width:480px) 100vw ,(max-width:768px) 50vw,33vw  "手机铺满 平板2个 其余3个 }} 放满页面 */}
        {/* fill style={{objectFit:'contain'}} 保持宽高放满页面 */}
        {/* 使用fill  要对父元素位置和高度进行 指定 relarive fixed */}
        <h2 className="font-poppins">OHD</h2>
        {/* {isVisible&&<HeavyComponent></HeavyComponent>} */}
      </>
    </main>

  );
}
