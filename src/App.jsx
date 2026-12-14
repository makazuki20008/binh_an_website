import { useEffect, useRef, useState } from 'react'
import './App.css'

function Slide() {
return(
   <div>
   <img class="slide" src="https://makazuki20008.github.io/binh_an_website/images/1796957160371-bdaca3cc484f4fc382af8976f1db383a.png" alt="Tranh thuy mac" />
   <figcaption>Tranh thuy mac duoc tao boi SI</figcaption>
   </div>
)
}

function Menu() {
return(
   <ol class="menu">
      <li>Trang chu</li>
      <li>Lien he</li>
      <li>Thong tin</li>
   </ol>
)
}

export default function App() {
  return (
    <main className="home">
      <Menu />
      <Slide />
       <p><i>14122026</i></p>
      <h1 class="first-title">Tieu de</h1>
    </main>
  )
}
