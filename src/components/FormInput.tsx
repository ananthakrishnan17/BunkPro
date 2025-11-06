import React from "react";

export default function FormInput({
  label, value, onChange, type = "text", placeholder
}: {
  label?: string;
  value: string | number;
  onChange: (v: any) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      {label && <label className="block text-sm text-gray-300 mb-1">{label}</label>}
      <input
        type={type}
        value={value as any}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-gray-100 focus:ring-2 focus:ring-green-500"
      />
    </div>
  );
}
