import { useState,useEffect } from 'react'
import '../App.css'

function Videos() {
  const [vid, setVid] = useState([])
 useEffect(() => {
   fetch('http://localhost:2000/videos')
   .then(data=>data.json())
   .then(vid=>vid.filter(mp3=>mp3.url.endsWith('.mp4')))
   .then(data=>setVid(data))

  }, []);

  return (
      <div className='flex flex-col justify-center items-center'>
        <div>
          <h1 className='text-6xl font-extrabold'>Videos</h1>
        </div>
       <div className='flex flex-wrap  w-full h-auto overflow-hidden mt-8'>
        {vid.map((video)=>(
          <a href={video.url} target='_blank' key={video._id}>
            <video src={video.url} controls  key={video._id} className=' w-74 h-43 m-3 border-black border-2 rounded-3xl'/>
            </a>
      ))}
     
      </div>
      </div>
  )
}

export default Videos

//****************   with LocalStorage ************************ */

// import { useState,useEffect } from 'react'
// import '../App.css'

// function Videos() {
//   const [vid, setVid] = useState([])
//  useEffect(() => {
//     const videos = []
//     let items=[];
//     for(let i=0;i<localStorage.length;i++){
//         items.push(localStorage.key(i))
//     }
//     let count=items.filter((item)=>item.startsWith('Video')).length
//     for (let i = 0; i <=count; i++) {
//       const item = localStorage.getItem(`Video${i}`)
//       if (item) {
//         try {
//           videos.push(item)
//         } catch (e) {
//           console.error(`Error parsing Video${i}:`, e)
//         }
//       }
//     }

//     setVid(videos)
//   }, [localStorage]);

//   return (
//       <div className='flex flex-col justify-center items-center'>
//         <div>
//           <h1 className='text-6xl font-extrabold'>Videos</h1>
//         </div>
//        <div className='flex flex-wrap  w-full h-auto overflow-hidden mt-8'>
//         {vid.map((url,index)=>(
//           <a href={url } target='_blank' key={index}>
//             <video src={url} controls  key={index} className=' w-78 h-56 m-3 border-black border-2 rounded-3xl'/>
//             </a>
//       ))}
     
//       </div>
//       </div>
//   )
// }

// export default Videos
