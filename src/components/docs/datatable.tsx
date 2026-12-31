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
}

const DataTable: React.FC<TableProps> = ({ headers, rows }) => {
  const resolvedRows = typeof rows === "function" ? rows() : rows;

  return (
    <div className="mt-5 overflow-x-auto text-[14px]">
      <table className="min-w-full table-auto border-collapse text-center">
        <thead>
          <tr>
            {headers.map((header, index) => (
              <th key={index}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {resolvedRows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>
                  {cell.link ? (
                    <a
                      href={cell.link}
                      className="block h-full w-full"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {cell.content}{" "}
                      {cell.linkIcon === false ? null : <Icon name="link" />}
                    </a>
                  ) : (
                    cell.content
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
