"use client";
import KpiCard from "@/components/KpiCard";
import useSummary from "@/components/UseSummary";
export default function Page(){
  const s = useSummary();
  if(!s) return <div>Loading…</div>;
  const k = s.kpis;
  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-5 gap-3">
        <KpiCard label="Active Headcount" value={k.active_headcount}/>
        <KpiCard label="Female %" value={`${k.female_pct}%`}/>
        <KpiCard label="Span of Control (median)" value={k.span_of_control_median}/>
        <KpiCard label="Attrition %" value={`${k.attrition_pct}%`}/>
        <KpiCard label="Engagement (avg)" value={k.engagement_avg}/>
      </div>
    </div>
  );
}