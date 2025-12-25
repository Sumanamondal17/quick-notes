
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Note from './components/Note'
import ViewNote from './components/ViewNote'

const router=createBrowserRouter(
  [
    {
      path:"/",
      element:
      <div>
        <Navbar/>
        <Home/>
      </div>
    },
    {
      path:"/notes",
      element:
      <div>
        <Navbar/>
        <Note/>
      </div>
    },
    {
      path:"/notes/:id",
      element:
      <div>
        <Navbar/>
        <ViewNote/>
      </div>
    },
  ]
);
function App() {
 

  return (
    <>
     <div>
        <RouterProvider router={router}/>
     </div>
    </>
  )
}

export default App
