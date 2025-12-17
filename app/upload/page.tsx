"use client" 
import React, { useState } from 'react'
import { CldImage, CldUploadWidget } from 'next-cloudinary';

interface CloudinaryInfo{
    public_id: string;
}

const Page = () => {
    const [publicId, setPublicId] = useState('');
    return (
        <>
     {publicId && <CldImage alt={'img'} src={publicId} width={270} height={100}></CldImage>}
      <CldUploadWidget
          uploadPreset="OHDzzz"
           onSuccess={(result, { widget }) => {
          // result 可能是 CloudinaryUploadWidgetInfo 对象
          if (result?.info && typeof result.info === 'object') {
            const info = result.info as CloudinaryInfo;
            if (info.public_id) {
              setPublicId(info.public_id);
            }
          }
        }}
        
        options={{ resourceType: "image", maxFiles: 1 }}
      >
  {({ open }) => {
    return (
      <button className='btn btn-primary mt-2 ml-2' onClick={() => open()}>
        Upload an Image
      </button>
    );
  }}
</CldUploadWidget>
        </>

  )
}

export default Page 