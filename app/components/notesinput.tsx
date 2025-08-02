"use client";
import React, { useState } from "react";

const Notesinput = () => {
  const [notes, setNotes] = useState<string[]>([]);
  const [note, setNote] = useState<string>("");

  function handleSubmit() {
    if (!note || note.trim() === "") return;
    setNotes([...notes, note.trim()]);
    setNote("");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 to-indigo-700 p-4">
      <div className="backdrop-blur-lg bg-white/10 p-8 rounded-2xl shadow-2xl w-full max-w-md border border-white/20">
        <h1 className="text-white text-3xl font-bold mb-6 text-center tracking-wide">
          ✨ Notes App
        </h1>

        <div className="flex items-center space-x-2 mb-6">
          <input
            type="text"
            placeholder="Write a note..."
            className="flex-1 px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-purple-300 transition"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          <button
            onClick={handleSubmit}
            className="bg-white text-purple-700 font-semibold px-4 py-2 rounded-lg hover:bg-purple-200 transition"
          >
            Add
          </button>
        </div>

        <div className="space-y-3 max-h-60 overflow-y-auto custom-scrollbar pr-1">
          {notes.length === 0 ? (
            <p className="text-white/70 text-center italic">No notes yet</p>
          ) : (
            notes.map((onenote, index) => (
              <div
                key={index}
                className="bg-white/20 text-white px-4 py-2 rounded-lg shadow-sm backdrop-blur-md hover:bg-white/30 transition"
              >
                {onenote}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Notesinput;
