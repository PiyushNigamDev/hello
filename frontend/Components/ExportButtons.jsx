
import { useEffect, useRef, useState } from "react";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { LuChevronDown, LuFileSpreadsheet, LuFileText } from "react-icons/lu";

const ExportButtons = ({ data = [], title = "VNEX Report" }) => {
  const [showOptions, setShowOptions] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!showOptions) return undefined;
    const closeOnOutsideClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) setShowOptions(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setShowOptions(false);
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [showOptions]);

  // Excel Download
  const downloadExcel = () => {
    const columns = data.length ? Object.keys(data[0]).filter((column) => column !== "__networkLevel") : [];
    const worksheet = XLSX.utils.aoa_to_sheet([[title], [], columns, ...data.map((item) => columns.map((column) => item[column] ?? ""))]);
    data.forEach((item, index) => {
      if (Number(item.__networkLevel) !== 1) return;
      columns.forEach((_, columnIndex) => {
        const cell = XLSX.utils.encode_cell({ r: index + 3, c: columnIndex });
        if (worksheet[cell]) worksheet[cell].s = { fill: { patternType: "solid", fgColor: { rgb: "C6EFCE" } } };
      });
    });
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Report");

    XLSX.writeFile(workbook, `${title.replace(/[^a-z0-9_-]+/gi, "_")}.xlsx`);
  };

  // PDF Download
  const downloadPDF = () => {
    const doc = new jsPDF();

    doc.text(doc.splitTextToSize(title, 180), 14, 15);

    if (data.length === 0) {
      doc.text("No data available", 14, 25);
    } else {
      const columns = Object.keys(data[0]).filter((column) => column !== "__networkLevel");

      autoTable(doc, {
        startY: 30,
        head: [columns],
        body: data.map((item) => columns.map((column) => item[column] ?? "")),
        didParseCell: (hook) => {
          if (hook.section === "body" && Number(data[hook.row.index]?.__networkLevel) === 1) {
            hook.cell.styles.fillColor = [198, 239, 206];
          }
        },
      });
    }

    doc.save(`${title.replace(/[^a-z0-9_-]+/gi, "_")}.pdf`);
  };

  return (
    <div ref={menuRef} className="relative inline-block w-full sm:w-auto">

      <button
        onClick={() => setShowOptions(!showOptions)}
        className="flex w-full items-center justify-center gap-2 cursor-pointer bg-blue-500 sm:w-auto  text-white px-4 py-2 rounded-lg
        hover:scale-105 transition-all duration-200 hover:bg-blue-700"
      >
        Download
        <LuChevronDown size={18} />
      </button>

      {showOptions && (
        <div className="absolute left-0 right-0 z-50 mt-2 w-full overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg sm:left-auto sm:right-0 sm:w-48">

          <button
            onClick={() => {
              downloadExcel();
              setShowOptions(false);
            }}
            className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-gray-100"
          >
            <LuFileSpreadsheet size={18} className="text-green-600" />
            Excel (.xlsx)
          </button>

          <button
            onClick={() => {
              downloadPDF();
              setShowOptions(false);
            }}
            className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-gray-100"
          >
            <LuFileText size={18} className="text-red-600" />
            PDF (.pdf)
          </button>

        </div>
      )}

    </div>
  );
};

export default ExportButtons;

