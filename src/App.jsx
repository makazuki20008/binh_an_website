import { useState, useEffect, useRef } from 'react';
import { useFadeIn } from './useFadeIn.js';
import './App.css'

function Welcome() {
  const ref = useRef(null);

  useFadeIn(ref, 1000);

  return (
    <h1 className="welcome" ref={ref}>
      Welcome
    </h1>
  );
}

function Slide() {
return(
   <div>
      <img class="slide" src="https://i.imgur.com/Zqo80xK.jpeg" alt="Tranh thuy mac" />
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

function App() {
  const [show, setShow] = useState(false);
  return (
     <main className="home">
      <Menu />
      <button onClick={() => setShow(!show)}>
        {show ? 'Remove' : 'Show'}
      </button>
      <hr />
      {show && <Welcome />}
      <Slide />
      <h1 class="first-title">Tieu de</h1>
    </main>
  );
}

export default App;
