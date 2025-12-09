import { useState,useEffect } from 'react'
import '../App.css'
import { data } from 'react-router-dom';

function Document() {
  const [doc, setDoc] = useState([])
 useEffect(() => {
   fetch('http://localhost:2000/document')
   .then(data=>data.json())
   .then(data=>data.filter(docs=>docs.url.endsWith('.pdf')))
   .then(data=>setDoc(data))
  }, []);
console.log(doc);

  return (
      <div className='flex flex-col justify-center items-center'>
        <div>
            <h1 className='text-6xl font-extrabold'>Files</h1>
        </div>
       <div className='flex flex-wrap  w-full h-auto overflow-hidden mt-8'>
        {doc.map((document)=>(
          <a href={document.url} key={document._id}  target="_blank" rel="noopener noreferrer">
                 <iframe src={document.url} className="w-96 h-70 m-3 border rounded-xl"  title={`Document ${document._id}`}/>
          </a>

      ))}
     
      </div>
      </div>
  )
}

export default Document


//**********with LocalStorage  ************* */

// import { useState,useEffect } from 'react'
// import '../App.css'

// function Document() {
//   const [doc, setDoc] = useState([])
//  useEffect(() => {
//     const Docs = []
   
//     let items=[];
//     for(let i=0;i<localStorage.length;i++){
//         items.push(localStorage.key(i))
//     }
//     let count=items.filter((item)=>item.startsWith('Document')).length
//     for (let i = 0; i <=count; i++) {
//       const item = localStorage.getItem(`Document${i}`)
//       if (item) {
//         try {
//           Docs.push(item)
//         } catch (e) {
//           console.error(`Error parsing Document${i}:`, e)
//         }
//       }
//     }

//     setDoc(Docs)
//   }, []);
// console.log(doc);

//   return (
//       <div className='flex flex-col justify-center items-center'>
//         <div>
//             <h1 className='text-6xl font-extrabold'>Files</h1>
//         </div>
//        <div className='flex flex-wrap  w-full h-auto overflow-hidden mt-8'>
//         {doc.map((url,index)=>(
//           <a href={url} key={index}  target="_blank" rel="noopener noreferrer">
//                  <iframe src={url} className="w-96 h-70 m-3 border rounded-xl"  title={`Document ${index}`}/>
//           </a>

//       ))}
     
//       </div>
//       </div>
//   )
// }

// export default Document
