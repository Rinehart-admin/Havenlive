import React from 'react';

type Props = {
  min?: number;
  max?: number;
  step?: number;
  defaultValue?: number[];
  onValueChange?: (v: number[]) => void;
};

export function Slider({ min=0, max=100, step=1, defaultValue=[0], onValueChange }: Props) {
  const [v, setV] = React.useState(defaultValue[0] ?? 0);
  return (
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      defaultValue={v}
      onChange={(e) => {
        const val = parseFloat(e.target.value);
        setV(val);
        onValueChange && onValueChange([val]);
      }}
      className="w-full accent-black"
    />
  );
}
