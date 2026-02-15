import React from 'react';
import Cell from './Cell';

function SudokuBoard({ board, onCellChange })  {
    return (
      <div className="sudoku-board"> 
        {board.map((row, rowIndex) => ( 
          <div className="sudoku-row" key={rowIndex}> 
            {row.map((value, colIndex) => ( 
              <Cell 
                key={`${rowIndex}-${colIndex}`} 
                row={rowIndex} 
                col={colIndex} 
                value={value} 
                onChange={onCellChange} 
              /> 
            ))} 
          </div> 

        ))}
        </div>
    )}   
    export default SudokuBoard
  
        
  