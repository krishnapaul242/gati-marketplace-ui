import React from 'react';
import { cn } from '@gati/utils';

export interface TableProps {
  headers: string[];
  rows: (string | number | React.ReactNode)[][];
  className?: string;
}

export const Table: React.FC<TableProps> = ({ headers, rows, className }) => {
  return (
    <div className={cn('w-full overflow-x-auto', className)}>
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-line">
            {headers.map((header, i) => (
              <th
                key={i}
                className="px-16 py-12 text-left text-caption font-semibold text-neutral-900 bg-neutral-50"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className="border-b border-line hover:bg-neutral-50 transition-colors"
            >
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="px-16 py-12 text-body-sm text-neutral-900">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
