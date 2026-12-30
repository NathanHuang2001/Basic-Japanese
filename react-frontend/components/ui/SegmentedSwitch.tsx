import React from "react";

// Same pink-to-orange gradient as "Dojo" in the navbar
const ACCENT = "linear-gradient(90deg, #d6336c, #f76707)";

export interface SwitchOption<T extends string> {
  value: T;
  title: string;
  subtitle?: string;
  lang?: string; // language of the title, e.g. "ja"
}

// A pill-shaped switch between a few options: the chosen option is filled with the accent gradient
function SegmentedSwitch<T extends string>({
  name,
  label,
  options,
  value,
  onChange,
}: {
  name: string;
  label: string; // accessible name of the whole switch
  options: SwitchOption<T>[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="d-inline-flex gap-1 p-1 rounded-pill bg-white shadow-sm border" role="group" aria-label={label}>
      {options.map((option) => {
        const active = option.value === value;
        const id = `${name}-${option.value}`;
        return (
          <React.Fragment key={option.value}>
            <input
              type="radio"
              className="btn-check"
              name={name}
              id={id}
              checked={active}
              onChange={() => onChange(option.value)}
            />
            <label
              className="btn rounded-pill px-4 d-flex flex-column align-items-center justify-content-center border-0"
              htmlFor={id}
              style={{
                minHeight: 44,
                lineHeight: 1.15,
                background: active ? ACCENT : "transparent",
                color: active ? "#fff" : "#495057",
              }}
            >
              <span lang={option.lang} className="fw-semibold">
                {option.title}
              </span>
              {option.subtitle && (
                <small style={{ fontSize: "0.7rem", letterSpacing: "0.12em", opacity: active ? 0.9 : 0.7 }}>
                  {option.subtitle}
                </small>
              )}
            </label>
          </React.Fragment>
        );
      })}
    </div>
  );
}

export default SegmentedSwitch;
