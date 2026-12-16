import { useState } from "react";
import * as XLSX from "xlsx";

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
      <input
        type="file"
        accept=".xlsx,.xls"
        onChange={handleFile}
      />

      <pre>
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}

export default ExcelReader;
