"use client";

import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");

  const convert = () => {
    try {
      if (mode === "encode") {
        setOutput(btoa(input));
      } else {
        setOutput(atob(input));
      }
    } catch { setOutput("Error: Invalid input"); }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-lime-500 to-green-600 flex items-center justify-center text-xl">🔤</div>
          <span className="text-xl font-bold">Base64.ai</span>
        </div>
      </header>
      <div className="max-w-2xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">Base64 Encoder/Decoder</h1>
          <p className="text-zinc-400 text-lg">Convert text to/from Base64 instantly</p>
        </div>
        <div className="flex gap-2 mb-6">
          <button onClick={() => setMode("encode")} className={`flex-1 py-3 rounded-xl font-medium ${mode === "encode" ? "bg-lime-600" : "bg-zinc-800"}`}>Encode</button>
          <button onClick={() => setMode("decode")} className={`flex-1 py-3 rounded-xl font-medium ${mode === "decode" ? "bg-lime-600" : "bg-zinc-800"}`}>Decode</button>
        </div>
        <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder={mode === "encode" ? "Enter text to encode..." : "Enter Base64 to decode..."} className="w-full h-40 p-4 rounded-2xl bg-zinc-900 border border-zinc-800 mb-4 resize-none" />
        <button onClick={convert} className="w-full py-4 rounded-xl font-bold bg-lime-600 hover:opacity-90 mb-4">{mode === "encode" ? "Encode →" : "Decode →"}</button>
        <textarea value={output} readOnly placeholder="Result..." className="w-full h-40 p-4 rounded-2xl bg-zinc-900 border border-zinc-800 font-mono text-green-400 resize-none" />
      </div>
    </div>
  );
}
