"use client";

export default function Print({ label }: { label: string }) {
  return <button type="button" className="paper__print" onClick={() => print()}>{label}</button>;
}
