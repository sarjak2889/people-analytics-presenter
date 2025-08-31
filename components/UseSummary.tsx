"use client";
import { useEffect, useState } from "react";
export default function useSummary(){
  const [data, setData] = useState<any|null>(null);
  useEffect(()=>{ fetch("/data/summary.json").then(r=>r.json()).then(setData); },[]);
  return data;
}