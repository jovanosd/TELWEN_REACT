 
import { Suspense } from 'react'
import './App.css'
import Carde from './assets/COMPONET/CARD/Carde'
import Component from './assets/COMPONET/COMPONENT'
 const appdata =fetch('App.json') .then(res=> res.json())
function App() {

  return (
    <>
     
     <header>
         <Component></Component>
      </header> 
      <main>
         <Suspense fallback={<span className="loading loading-dots loading-lg"></span>}>
            <Carde appdata={appdata} ></Carde>
         </Suspense>
      </main>
  
     
    </>
  )
}

export default App
