import React from 'react';
import './CustomCheckbox.css'; // Make sure to import the CSS file

const CustomCheckbox = ({ checked, onChange, label }) => {
  return (
    <label className="custom-checkbox">
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className="checkmark"></span>
      {label}
    </label>
  );
};

export default CustomCheckbox;
