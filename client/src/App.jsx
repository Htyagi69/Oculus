import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './sections/Home'
import Images from './sections/Images'
import Videos from './sections/Videos'
import Document from './sections/Document'
import Audio from './sections/Audio'


function App() {
const router=createBrowserRouter([
  {
    path:'/',
    element:<Home/>
  },
  {
    path:'/Images',
    element:<Images/>
  },
  {
    path:'/Videos',
    element:<Videos/>
  },
  {
    path:'/Audio',
    element:<Audio/>
  },
  {
    path:'/docs',
    element:<Document/>
  },
])
  return (
  <>
 <RouterProvider router={router}/>
  </>
  )
}

export default App
