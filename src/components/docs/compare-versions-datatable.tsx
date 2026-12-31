import React from "react";
import Icon from "./icons";

interface TableRowItem {
  content: string;
  link?: string;
  linkIcon?: boolean;
}

interface TableProps {
  headers: string[];
  rows: Array<Array<TableRowItem>> | (() => Array<Array<TableRowItem>>);
  title?: string;
}

const CompareVersionsDataTable: React.FC<TableProps> = ({
  headers,
  rows,
  title,
}) => {
  const resolvedRows = typeof rows === "function" ? rows() : rows;

  return (
    <div className="mb-16 mt-10 overflow-x-auto text-[14px]">
      {title && (
        <div className="mb-5 text-center text-lg font-bold text-ink dark:text-white">
          {title}
        </div>
      )}

      <table className="min-w-full table-auto border-collapse">
        <thead>
          <tr>
            {headers.map((header, index) => (
              <th
                key={index}
                className={`whitespace-nowrap ${index === 0 ? "text-left" : "text-center"}`}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {resolvedRows.map((row, rowIndex) => (
            <tr key={rowIndex} className="">
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={
                    cellIndex === 0 ? "w-[60%] text-left" : "text-center"
                  }
                >
                  {cell.content}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CompareVersionsDataTable;
