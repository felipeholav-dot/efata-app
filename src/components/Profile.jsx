import React, { useEffect, useState } from "react";
import { Church, MapPin, LogOut } from "lucide-react";
import { supabase } from "../lib/supabaseClient";

function initials(name = "") {
  return name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}

export default function Profile({ userId }) {
  const [perfil, setPerfil] = useState(null);
  const [editando, setEditando] = useState(false);
  const [form, setForm] = useState({ igreja: "", cidade: "" });
  const [stats, setStats] = useState({ posts: 0, oracoes: 0, grupos: 0 });

  const carregar = async () => {
    const { data } = await supabase.from("profiles").select("*").eq("id", userId).single();
    if (data) {
      setPerfil(data);
      setForm({ igreja: data.igreja || "", cidade: data.cidade || "" });
    }

    const [{ count: posts }, { count: oracoes }, { count: grupos }] = await Promise.all([
      supabase.from("posts").select("id", { count: "exact", head: true }).eq("autor_id", userId),
      supabase.from("prayer_actions").select("id", { count: "exact", head: true }).eq("user_id", userId),
      supabase.from("group_memberships").select("grupo_id", { count: "exact", head: true }).eq("user_id", userId),
    ]);
    setStats({ posts: posts || 0, oracoes: oracoes || 0, grupos: grupos || 0 });
  };

  useEffect(() => {
    carregar();
  }, []);

  const salvar = async () => {
    await supabase.from("profiles").update(form).eq("id", userId);
    setEditando(false);
    carregar();
  };

  if (!perfil) return <p className="text-center text-[12px] text-[#3E5772]/50 py-6">Carregando perfil...</p>;

  return (
    <div className="pt-2">
      <div className="flex flex-col items-center text-center mb-5">
        <div className="w-16 h-16 rounded-full bg-[#1E4B8F] text-white flex items-center justify-center text-xl font-semibold mb-2">
          {initials(perfil.nome)}
        </div>
        <p className="text-[17px] text-[#1E4B8F]" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
          {perfil.nome}
        </p>

        {!editando ? (
          <p className="text-[12px] text-[#3E5772]/60 flex items-center gap-1 mt-0.5 flex-wrap justify-center">
            {perfil.igreja && (
              <>
                <Church size={11} /> {perfil.igreja}
              </>
            )}
            {perfil.cidade && (
              <>
                <span className="mx-0.5">·</span>
                <MapPin size={11} /> {perfil.cidade}
              </>
            )}
            <button onClick={() => setEditando(true)} className="ml-2 text-[#1E4B8F] font-semibold underline">
              editar
            </button>
          </p>
        ) : (
          <div className="w-full space-y-2 mt-2">
            <input
              value={form.igreja}
              onChange={(e) => setForm({ ...form, igreja: e.target.value })}
              placeholder="Igreja que congrega"
              className="w-full border border-[#1E4B8F]/20 rounded-lg px-3 py-2 text-[12.5px]"
            />
            <input
              value={form.cidade}
              onChange={(e) => setForm({ ...form, cidade: e.target.value })}
              placeholder="Cidade"
              className="w-full border border-[#1E4B8F]/20 rounded-lg px-3 py-2 text-[12.5px]"
            />
            <button onClick={salvar} className="w-full bg-[#1E4B8F] text-white rounded-lg py-2 text-[12.5px] font-semibold">
              Salvar
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          [stats.posts, "Posts"],
          [stats.oracoes, "Orações"],
          [stats.grupos, "Grupos"],
        ].map(([n, l]) => (
          <div key={l} className="bg-white border border-[#1E4B8F]/10 rounded-xl py-2.5 text-center">
            <p className="text-[15px] font-semibold text-[#1E4B8F]">{n}</p>
            <p className="text-[10.5px] text-[#3E5772]/55">{l}</p>
          </div>
        ))}
      </div>

      <button
        onClick={() => supabase.auth.signOut()}
        className="w-full flex items-center justify-center gap-2 text-[12.5px] font-semibold text-[#3E5772]/70 border border-[#1E4B8F]/15 rounded-lg py-2.5"
      >
        <LogOut size={14} /> Sair da conta
      </button>
    </div>
  );
}
