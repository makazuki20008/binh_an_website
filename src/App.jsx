import { useState, useEffect, useRef } from 'react';
import { useFadeIn } from './useFadeIn.js';
import * as XLSX from "xlsx";
import './App.css'

const sampleData = [
  { id: 1, ten: "An", tuoi: 25, thanhPho: "Nha Trang" },
  { id: 2, ten: "Bình", tuoi: 30, thanhPho: "Đà Nẵng", hoatDong: true },
  { id: 3, ten: "Chi", tuoi: 28, kyNang: ["React", "Vue"] },
];

// Chuyển mọi kiểu giá trị thành chuỗi để render an toàn
const formatValue = (value) => {
  if (value === undefined || value === null) return "-";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
};

//Hiển thị dữ liệu dạng bảng
function JsonTable({ data = sampleData }) {
  if (!data.length) return <p className="p-4">Không có dữ liệu.</p>;

  // Gộp key của tất cả object, vì mỗi hàng có thể có field khác nhau
  const columns = [...new Set(data.flatMap((row) => Object.keys(row)))];

  return (
    <div className="overflow-x-auto p-4">
      <table className="min-w-full border border-gray-300 text-sm">
        <thead className="bg-gray-100 text-gray-900">
          <tr>
            {columns.map((col) => (
              <th key={col} className="border border-gray-300 px-3 py-2 text-left">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={row.id ?? index}>
              {columns.map((col) => (
                <td key={col} className="border border-gray-300 px-3 py-2">
                  {formatValue(row[col])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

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
         <JsonTable data={data} />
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
