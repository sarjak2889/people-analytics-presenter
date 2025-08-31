"use client";
import React from "react";
export default function KpiCard({label, value, hint}:{label:string; value:any; hint?:string}){
  return (
    <div className="card">
      <div className="kpi">{label}</div>
      <div className="kpi-value mt-1">{value}</div>
      {hint && <div className="text-xs text-slate-400 mt-1">{hint}</div>}
    </div>
  );
}