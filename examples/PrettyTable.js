
import Table from 'cli-table3'; // npm install cli-table3

import AsciiTable from 'ascii-table'; // npm install ascii-table

import { table } from 'table'; // npm install table

export function _table(){
  
  console.table([
    { goods: "Iron", quantity: 10 },
    { goods: "Wood", quantity: 25 }
  ]);


  const table2 = new Table({
    head: ['Goods', 'Quantity'],
    // colWidths: [20, 10],
    style: {head: [], border: []}
  });

  table2.push(
    ['Iron', 10],
    ['Wood', 25]
  );
  console.log(table2.toString());


  const table3 = new AsciiTable('Cargo');
  table3.setHeading('Goods', 'Quantity');
  table3.addRow('Iron', 10);
  table3.addRow('Wood', 25);

  console.log(table3.toString());


  const data = [
    ['Goods', 'Quantity'],
    ['Iron', 10],
    ['Wood', 25],
  ];

const output = table(data, {
    border: {
      topBody: '-',
      topJoin: '+',
      topLeft: '+',
      topRight: '+',
      bottomBody: '-',
      bottomJoin: '+',
      bottomLeft: '+',
      bottomRight: '+',
      bodyLeft: '|',
      bodyRight: '|',
      bodyJoin: '|',
      joinBody: '-',
      joinLeft: '+',
      joinRight: '+',
      joinJoin: '+',
    }
  });

  console.log(output);


  return function(x){
      return "Hello";
    }
}