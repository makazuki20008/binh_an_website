import { useState, useEffect, useRef } from 'react';
import { useFadeIn } from './useFadeIn.js';
import * as XLSX from "xlsx";
import './App.css'

function ExcelReader() {
  const [data, setData] = useState([]);

  const handleFile = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = (e) => {
      const workbook = XLSX.read(
        e.target.result,
        { type: "array" }
      );

      const sheetName = workbook.SheetNames[0];

      const worksheet = workbook.Sheets[sheetName];

      const jsonData = XLSX.utils.sheet_to_json(
        worksheet,
        { defval: "" }
      );

      setData(jsonData);
    };

    reader.readAsArrayBuffer(file);
  };

  return (
    <div>
      <p>Excel to json:</p>
      <input
        type="file"
        accept=".xlsx,.xls"
        onChange={handleFile}
      />
      <div class="json-of-excel">
         <pre>
           {JSON.stringify(data, null, 2)}
         </pre>
      </div>
    </div>
  );
}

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
   <div class="image-box">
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
     <>
      <Menu />
      <button onClick={() => setShow(!show)}>
        {show ? 'Remove' : 'Show'}
      </button>
      <hr />
      {show && <Welcome />}
      <Slide />
      <ExcelReader />
    </>
  );
}

export default App;
