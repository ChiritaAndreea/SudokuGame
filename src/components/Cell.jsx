
import React from 'react'; 
 
function Cell({ row, col, value, onChange }) { 
  const handleInputChange = (e) => { 
    onChange(row, col, e.target.value); 
  }; 
 
  return ( 
    <input 
      className="cell" 
      type="text" 
      value={value === 0 ? '' : value} 
      onChange={handleInputChange} 
      maxLength="1" 
    /> 
  );
}
 export default Cell
