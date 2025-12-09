"use client";
import React, { useEffect, useState } from "react";
import { FileUpload } from "@/components/ui/file-upload";

export function FileUploadWrapper() {
  const [files, setFiles] = useState([]);
  const [urls,setUrls]=useState([]);
  const handleFileUpload = async(files) => {
    setFiles(files);
    console.log("files:",files);
    const formdata=new FormData()
    for(let i=0;i<files.length;i++){
      formdata.append('images',files[i]);
    }
      const response=await fetch('http://localhost:2000/upload', {
            method: 'POST',
            body: formdata,
        })
        
        const data=await response.json();
        console.log("data:",data);
        // setUrls(data.links);
        
        for(let i =0;i<(data.links).length;i++){
        if (data.links[i].url.endsWith('.pdf')) {
         data.links[i].type = 'document';
          }
        if (data.links[i].url.endsWith('.mp3')) {
         data.links[i].type = 'audio';
          }
        }
       
        // setImg(data.links)
        let items=[];
        for(let i=0;i<localStorage.length;i++){
          items.push(localStorage.key(i))
        }
        let imgcount=items.filter(item=>item.startsWith('Image')).length
        let vidcount=items.filter(item=>item.startsWith('Video')).length
        let audcount=items.filter(item=>item.startsWith('Audio')).length
        let doccount=items.filter(item=>item.startsWith('Document')).length

        for(let i=0;i<(data.links).length;i++){
          if(data.links[i].type=='image'){
          localStorage.setItem(`Image${imgcount}`,data.links[i].url)
          }
          if(data.links[i].type=='video'){
          localStorage.setItem(`Video${vidcount}`,data.links[i].url)
          }
          if(data.links[i].type=='audio'){
          localStorage.setItem(`Audio${audcount}`,data.links[i].url)
          }
          if(data.links[i].type=='document'){
          localStorage.setItem(`Document${doccount}`,data.links[i].url)
          }
      
        }
        window.location.reload()
};
  return (
    <div
      className="w-full max-w-4xl mx-auto min-h-96 border border-dashed bg-white dark:bg-black border-neutral-200 dark:border-neutral-800 rounded-lg">
      <FileUpload onChange={handleFileUpload} />
    </div>
  );
}

