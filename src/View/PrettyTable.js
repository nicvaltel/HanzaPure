
import { table } from 'table'; // npm install table

export function _table(data){
  
  // const data = [
  //   ['Goods', 'Quantity'],
  //   ['Iron', 10],
  //   ['Wood', 25],
  // ];



  return table(data, {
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
    },
    drawHorizontalLine: (index, size) => {
      // index = 0 -> верхняя линия
      // index = 1 -> линия после заголовков
      // index = size -> нижняя линия
      return index === 0 || index === 1 || index === size;
    }
  });
}