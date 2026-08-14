import React, { useEffect, useState } from "react";
import { BookOpen, Send } from "lucide-react";
import { supabase } from "../lib/supabaseClient";
import PostCard from "./PostCard";

const VERSE = {
  text: '"Efatá", que quer dizer: Abre-te. E logo se abriram os seus ouvidos.',
  ref: "Marcos 7:34-35",
};

const TIPOS = [
  { value: "reflexao", label: "Reflexão" },
  { value: "testemunho", label: "Testemunho" },
  { value: "pedido_oracao", label: "Pedido de oração" },
];

export default function Feed({ userId }) {
  const [posts, setPosts] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [texto, setTexto] = useState("");
  const [tipo, setTipo] = useState("reflexao");
  const [publicando, setPublicando] = useState(false);

  const carregarPosts = async () => {
    setCarregando(true);
    const { data, error } = await supabase
      .from("posts")
      .select("*, profiles:autor_id (nome, igreja, cidade)")
      .eq("visibilidade", "publico")
      .order("criado_em", { ascending: false })
      .limit(30);

    if (!error) setPosts(data || []);
    setCarregando(false);
  };

  useEffect(() => {
    carregarPosts();
  }, []);

  const publicar = async (e) => {
    e.preventDefault();
    if (!texto.trim()) return;
    setPublicando(true);

    const { error } = await supabase.from("posts").insert({
      autor_id: userId,
      tipo,
      texto: texto.trim(),
      visibilidade: "publico",
    });

    if (!error) {
      setTexto("");
      setTipo("reflexao");
      carregarPosts();
    }
    setPublicando(false);
  };

  return (
    <div className="space-y-3.5">
      {/* Versículo do dia */}
      <div className="rounded-2xl border border-[#5FA8E8]/40 bg-gradient-to-br from-[#1E4B8F] to-[#2A5FA8] p-4 relative overflow-hidden">
        <div className="absolute right-2 top-2 opacity-20">
          <BookOpen size={40} className="text-white" />
        </div>
        <p className="text-[10px] uppercase tracking-widest text-[#BFD9F5] font-semibold mb-1.5">
          Versículo do dia
        </p>
        <p
          className="text-[14.5px] text-white leading-snug italic pr-6"
          style={{ fontFamily: "'Fraunces', Georgia, serif" }}
        >
          {VERSE.text}
        </p>
        <p className="text-[11px] text-[#BFD9F5] mt-1.5">{VERSE.ref}</p>
      </div>

      {/* Composer */}
      <form onSubmit={publicar} className="bg-white rounded-2xl border border-[#1E4B8F]/10 p-3.5 space-y-2.5">
        <textarea
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Compartilhe uma reflexão, testemunho ou pedido de oração..."
          rows={2}
          className="w-full text-[13.5px] outline-none resize-none placeholder:text-[#3E5772]/40"
        />
        <div className="flex items-center justify-between">
          <select
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
            className="text-[12px] border border-[#1E4B8F]/20 rounded-full px-2.5 py-1 text-[#1E4B8F] bg-white"
          >
            {TIPOS.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
          <button
            type="submit"
            disabled={publicando || !texto.trim()}
            className="flex items-center gap-1.5 bg-[#1E4B8F] text-white text-[12.5px] font-semibold px-3.5 py-1.5 rounded-full disabled:opacity-50"
          >
            <Send size={13} /> Publicar
          </button>
        </div>
      </form>

      {/* Lista de posts */}
      {carregando && <p className="text-center text-[12px] text-[#3E5772]/50 py-6">Carregando feed...</p>}
      {!carregando && posts.length === 0 && (
        <p className="text-center text-[12px] text-[#3E5772]/50 py-6">
          Ainda não há posts. Seja o primeiro a compartilhar!
        </p>
      )}
      {posts.map((post) => (
        <PostCard key={post.id} post={post} userId={userId} />
      ))}
    </div>
  );
}
