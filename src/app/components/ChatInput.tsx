"use client";
import { useEffect, useState, useRef } from "react";
import "./chatInput.scss";

import type { sendStatus } from "../types";

export const ChatInput = ({ onFetch }: {onFetch: (text: string) => Promise<void> }) => {
  const [text, setText] = useState("");
  const [status, setStatus] = useState<sendStatus>("idle");
  const ref = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [text]);

  const handleChange = (e) => {
    setStatus("idle");
    setText(e.target.value);
  };

  const handleClick = async () => {
    if (!text || !text.trim()) {
      setStatus("empty");
      return;
    }

    setStatus("loading");

    try {
      await onFetch(text);
      setText("");
      setStatus("success");
    } catch (error) {
      console.error(error);
      setStatus("idle");
    } 
  };

  return (
    <div className="flex w-full items-end gap-2 rounded-xl bg-zinc-800 p-3">
      <textarea
        ref={ref}
        value={text}
        onChange={handleChange}
        rows={1}
        placeholder="Вставьте текст встречи…"
        className="textarea flex-1 resize-none bg-transparent outline-none max-h-60 overflow-y-auto"
      />
      {status === "empty" && (
        <p className="text-red-600 font-semibold py-0.5">
          Пожалуйста, введите текст
        </p>
      )}
      <button
        className="shrink-0 rounded-lg bg-amber-600 px-4 py-2 cursor-pointer text-zinc-900 transition ease-linear hover:bg-amber-500 "
        onClick={handleClick}
        disabled={status === "loading" ? true : false}
      >
        Отправить
      </button>
    </div>
  );
};
