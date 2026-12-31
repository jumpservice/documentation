import React from "react";
import Icon from "./icons";

type TableProps = {
  headers: string[];
  rows: (string | number | boolean)[][];
};

const ResourceAttributeTable: React.FC<TableProps> = ({ headers, rows }) => {
  return (
    <div className="mt-10 w-full overflow-x-auto text-[14px]">
      <table className="w-full table-fixed border-collapse">
        <thead>
          <tr>
            {headers.map((header, idx) => (
              <th
                key={idx}
                className={`break-words ${idx === 0 ? "w-1/2" : "w-1/2"}`}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIdx) => {
            const normalizedRow =
              row.length < headers.length
                ? row.concat(Array(headers.length - row.length).fill("-"))
                : row.slice(0, headers.length);

            return (
              <tr key={rowIdx} className="text-left">
                {normalizedRow.map((cell, cellIdx) => {
                  const raw = String(cell);
                  const isRequired = raw.startsWith("*");
                  const display = isRequired ? raw.slice(1) : raw;

                  return (
                    <td
                      key={cellIdx}
                      className={`break-words align-top ${cellIdx === 0 ? "w-1/2" : "w-1/2"}`}
                    >
                      {isRequired && <Icon name="*" />}
                      <span dangerouslySetInnerHTML={{ __html: display }} />
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ResourceAttributeTable;
