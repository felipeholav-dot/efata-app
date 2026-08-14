import React, { useState } from "react";
import { Flame, MessageCircle, Share2, Church, MapPin } from "lucide-react";
import { supabase } from "../lib/supabaseClient";

const TIPO_LABEL = {
  pedido_oracao: { label: "Pedido de oração", cls: "bg-[#1E4B8F]/10 text-[#1E4B8F] border-[#1E4B8F]/25" },
  testemunho: { label: "Testemunho", cls: "bg-[#2A5FA8]/10 text-[#1E4B8F] border-[#2A5FA8]/25" },
  reflexao: { label: "Reflexão", cls: "bg-[#3E5772]/10 text-[#3E5772] border-[#3E5772]/20" },
  versiculo: { label: "Versículo", cls: "bg-[#5FA8E8]/15 text-[#1E4B8F] border-[#5FA8E8]/30" },
};

function initials(name = "") {
  return name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}

export default function PostCard({ post, userId, onPray }) {
  const [praying, setPraying] = useState(false);
  const [count, setCount] = useState(post.contagem_oracoes || 0);
  const [jaOrou, setJaOrou] = useState(false);

  const handlePray = async () => {
    if (jaOrou || praying) return;
    setPraying(true);

    const { error } = await supabase
      .from("prayer_actions")
      .insert({ post_id: post.id, user_id: userId });

    if (!error) {
      setCount((c) => c + 1);
      setJaOrou(true);
      if (onPray) onPray(post.id);
    } else if (error.code === "23505") {
      // unique violation — já tinha orado (ex: em outra aba)
      setJaOrou(true);
    }
    setPraying(false);
  };

  const tipoInfo = TIPO_LABEL[post.tipo] || TIPO_LABEL.reflexao;
  const autor = post.profiles || {};

  return (
    <div className="bg-white rounded-2xl border border-[#1E4B8F]/10 p-4 shadow-sm">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-[#1E4B8F] text-white flex items-center justify-center text-xs font-semibold shrink-0">
            {initials(autor.nome)}
          </div>
          <div className="leading-tight">
            <p className="text-[13.5px] font-semibold text-[#1E4B8F]">{autor.nome || "Membro Efatá"}</p>
            <p className="text-[11px] text-[#3E5772]/60 flex items-center gap-1 flex-wrap">
              {autor.igreja && (
                <>
                  <Church size={10} /> {autor.igreja}
                </>
              )}
              {autor.cidade && (
                <>
                  <span className="mx-0.5">·</span>
                  <MapPin size={10} /> {autor.cidade}
                </>
              )}
            </p>
          </div>
        </div>
      </div>

      <span className={`text-[10px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded-full border ${tipoInfo.cls}`}>
        {tipoInfo.label}
      </span>
      {post.status_resposta && (
        <span className="ml-1.5 text-[10px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded-full border bg-[#5FA8E8]/15 text-[#1E4B8F] border-[#5FA8E8]/30">
          Deus respondeu 🙌
        </span>
      )}

      <p className="text-[14px] text-[#1E2E44] leading-relaxed my-3">{post.texto}</p>

      <div className="flex items-center gap-4 pt-2.5 border-t border-[#1E4B8F]/10">
        <button
          onClick={handlePray}
          disabled={jaOrou}
          className={`flex items-center gap-1.5 text-[12.5px] font-medium active:scale-95 transition-transform ${
            jaOrou ? "text-[#5FA8E8]" : "text-[#1E4B8F]"
          }`}
        >
          <Flame size={17} fill={jaOrou ? "#5FA8E8" : "none"} />
          {jaOrou ? "Orando" : "Estou orando"}
          <span className="text-[#3E5772]/50 font-normal">· {count}</span>
        </button>
        <button className="flex items-center gap-1.5 text-[12.5px] font-medium text-[#3E5772]/70">
          <MessageCircle size={16} /> {post.contagem_comentarios || 0}
        </button>
        <button className="flex items-center gap-1.5 text-[12.5px] font-medium text-[#3E5772]/70 ml-auto">
          <Share2 size={15} />
        </button>
      </div>
    </div>
  );
}
