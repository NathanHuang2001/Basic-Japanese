import React from "react";

// A number with a decrease and an increase button, kept between min and max
const AmountStepper: React.FC<{
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  label?: string;
}> = ({ value, onChange, min = 1, max = 104, label = "Amount" }) => {
  return (
    <div className="input-group w-auto" role="group" aria-label={label}>
      <button
        type="button"
        className="btn btn-outline-secondary"
        aria-label="Decrease"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        −
      </button>
      <output
        className="input-group-text bg-white justify-content-center fw-semibold"
        style={{ minWidth: 56 }}
        aria-live="polite"
      >
        {value}
      </output>
      <button
        type="button"
        className="btn btn-outline-secondary"
        aria-label="Increase"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
      >
        +
      </button>
    </div>
  );
};

export default AmountStepper;
