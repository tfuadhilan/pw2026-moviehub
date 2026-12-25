"use client";

import { useState } from "react";
import { kelasInput } from "@/components/ui/isian";

// Isian kata sandi dengan tombol Show/Hide.
export function IsianSandi({ label, name, autoComplete }) {
  const [tampil, setTampil] = useState(false);
  return (
    <div className="flex flex-col gap-1.5 text-sm font-medium">
      <label htmlFor={name}>{label}</label>
      <div className="relative">
        <input
          id={name}
          name={name}
          type={tampil ? "text" : "password"}
          required
          minLength={8}
          autoComplete={autoComplete}
          className={`${kelasInput} pr-16 font-normal`}
        />
        <button
          type="button"
          onClick={() => setTampil(!tampil)}
          className="absolute inset-y-0 right-3 text-xs text-primary"
        >
          {tampil ? "Hide" : "Show"}
        </button>
      </div>
    </div>
  );
}
