import { useState,useEffect } from 'react'
import '../App.css'

function Images() {
  const [img, setImg] = useState([])
 useEffect(() => {
   fetch('http://localhost:2000/images')
                    .then(img=>img.json())
                    .then(data=>data.filter(img=>{
                      const ends=['.jpeg','.png','.webp'];
                      return ends.some(end=>img.url.toLowerCase().endsWith(end))
                    }))
                    .then(data=>setImg(data))    
  }, []);
console.log(img);

  return (
      <div className='flex flex-col justify-center items-center'>
        <div>
          <h1 className='text-6xl font-extrabold'>Gallery</h1>
        </div>
       <div className='flex flex-wrap  w-full h-auto overflow-hidden mt-8'>
        {img.map((image)=>(
          <a href={image.url} target='_blank' key={image._id}>
            <img src={image.url} alt="img"  key={image._id} className=' w-50 h-50 m-3 border-black border-2  rounded-3xl'/>
            </a>
      ))}
     
      </div>
      </div>
  )
}

export default Images



//***************** with LocalStorage ************************ */

// import { useState,useEffect } from 'react'
// import '../App.css'

// function Images() {
//   const [img, setImg] = useState([])
//  useEffect(() => {
//     const images = []
   
//     let items=[];
//     for(let i=0;i<localStorage.length;i++){
//         items.push(localStorage.key(i))
//     }
//     let count=items.filter((item)=>item.startsWith('Image')).length
//     for (let i = 0; i <=count; i++) {
//       const item = localStorage.getItem(`Image${i}`)
//       if (item) {
//         try {
//           images.push(item)
//         } catch (e) {
//           console.error(`Error parsing Image${i}:`, e)
//         }
//       }
//     }

//     setImg(images)
//   }, []);
// console.log(img);

//   return (
//       <div className='flex flex-col justify-center items-center'>
//         <div>
//           <h1 className='text-6xl font-extrabold'>Gallery</h1>
//         </div>
//        <div className='flex flex-wrap  w-full h-auto overflow-hidden mt-8'>
//         {img.map((url,index)=>(
//           <a href={url } target='_blank' key={index}>
//             <img src={url} alt="img"  key={index} className=' w-96 h-70 m-3 border-black border-2  rounded-3xl'/>
//             </a>
//       ))}
     
//       </div>
//       </div>
//   )
// }

// export default Images
