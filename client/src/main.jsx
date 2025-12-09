import { createContext, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {NavigationMenuDemo} from './components/Navigation'
import {DraggableCardDemo} from './components/cards'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <NavigationMenuDemo/>
    <App />
     <DraggableCardDemo/>
  </StrictMode>,
)
