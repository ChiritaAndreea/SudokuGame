import React, { useState } from 'react'; 
import SudokuBoard from './components/SudokuBoard'; 
import './App.css';  
 
const initialBoard = [ 
  [5, 3, 0, 0, 7, 0, 0, 0, 0], 
  [6, 0, 0, 1, 9, 5, 0, 0, 0], 
  [0, 9, 8, 0, 0, 0, 0, 6, 0], 
  [8, 0, 0, 0, 6, 0, 0, 0, 3], 
  [4, 0, 0, 8, 0, 3, 0, 0, 1], 
  [7, 0, 0, 0, 2, 0, 0, 0, 6], 
  [0, 6, 0, 0, 0, 0, 2, 8, 0], 
  [0, 0, 0, 4, 1, 9, 0, 0, 5], 
  [0, 0, 0, 0, 8, 0, 0, 7, 9] 
]; 

function App() { 
    const [board, setBoard] = useState(initialBoard); 
   
    const handleCellChange = (row, col, value) => { 
      if (value === '' || /^[1-9]$/.test(value)) { 
        const updatedBoard = board.map((r, i) => 
          r.map((cell, j) => (i === row && j === col ? (value === '' ? 0 : 
  parseInt(value)) : cell)) 
        ); 
        setBoard(updatedBoard); 
      } 
    };
    const validateBoard = (b) => { 
        for (let i = 0; i < 9; i++) { 
          let rowSet = new Set(); 
          let colSet = new Set(); 
          for (let j = 0; j < 9; j++) { 
            if (b[i][j] !== 0) { 
              if (rowSet.has(b[i][j])) return false; 
              rowSet.add(b[i][j]); 
            } 
            if (b[j][i] !== 0) { 
              if (colSet.has(b[j][i])) return false; 
              colSet.add(b[j][i]); 
            } 
        }
     }
     for (let r = 0; r < 9; r += 3) { 
        for (let c = 0; c < 9; c += 3) { 
          let boxSet = new Set(); 
          for (let i = r; i < r + 3; i++) { 
            for (let j = c; j < c + 3; j++) { 
              if (b[i][j] !== 0) { 
                if (boxSet.has(b[i][j])) return false; 
                boxSet.add(b[i][j]); 
              } 
            } 
          } 
        }
      } 
      return true; 
    }; 
   
    const checkCompletion = () => { 
      const isComplete = board.every(row => row.every(cell => cell !== 0)); 
      const noConflicts = validateBoard(board); 
      if (isComplete && noConflicts) { 
        alert('Felicitări, Sudoku complet!'); 
      } else { 
        alert('Sudoku incomplet, mai inearca.'); 
      } 
    }; 
    const resetBoard = () => { 
        setBoard(initialBoard); 
      }; 
     
      return ( 
        <div className="App"> 
          <h1>Sudoku</h1> 
          <SudokuBoard board={board} onCellChange={handleCellChange} /> 
          <div className="buttons"> 
            <button onClick={checkCompletion}>Check</button> 
            <button onClick={resetBoard}>Reset</button> 
          </div> 
        </div> 
      ); 
    } 
     
    export default App; 
    
  
    
        
    
    
  
