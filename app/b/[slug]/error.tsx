"use client";
export default function Error({ reset }: { reset: () => void }) {
  return <main className="p-10 text-center">This profile could not be loaded. <button onClick={reset} className="underline">Try again</button></main>;
}
