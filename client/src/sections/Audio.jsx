import { useState,useEffect } from 'react'
import '../App.css'

function Audio() {
  const [aud, setAud] = useState([])
 useEffect(() => {
  fetch('http://localhost:2000/audio')
   .then(data=>data.json())
   .then(aud=>aud.filter(data=>data.url.endsWith('.mp3')))
   .then(data=>setAud(data))
  }, []);

  return (
      <div className='flex flex-col justify-center items-center'>
        <div>
            <h1 className='text-6xl font-extrabold'>Sounds</h1>
        </div>
       <div className='flex flex-wrap  w-full h-auto overflow-hidden mt-8'>
        {aud.map((audio)=>(
          <a href={audio.url } target='_blank' key={audio._id}>
            <audio src={audio.url} controls  key={audio._id} className=' w-78  m-3'/>
            </a>
      ))}
     
      </div>
      </div>
  )
}

export default Audio

//*********with localstorage ***** */

// import { useState,useEffect } from 'react'
// import '../App.css'

// function Audio() {
//   const [aud, setAud] = useState([])
//  useEffect(() => {
//     const audi = []
//     let items=[];
//     for(let i=0;i<localStorage.length;i++){
//         items.push(localStorage.key(i))
//     }
//     let count=items.filter((item)=>item.startsWith('Audio')).length
//     for (let i = 0; i <=count; i++) {
//       const item = localStorage.getItem(`Audio${i}`)
//       if (item) {
//         try {
//           audi.push(item)
//         } catch (e) {
//           console.error(`Error parsing Audio${i}:`, e)
//         }
//       }
//     }

//     setAud(audi)
//   }, [localStorage]);

//   return (
//       <div className='flex flex-col justify-center items-center'>
//         <div>
//             <h1 className='text-6xl font-extrabold'>Sounds</h1>
//         </div>
//        <div className='flex flex-wrap  w-full h-auto overflow-hidden mt-8'>
//         {aud.map((url,index)=>(
//           <a href={url } target='_blank' key={index}>
//             <audio src={url} controls  key={index} className=' w-78  m-3'/>
//             </a>
//       ))}
     
//       </div>
//       </div>
//   )
// }

// export default Audio
