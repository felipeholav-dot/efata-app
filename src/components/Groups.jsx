import React, { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { supabase } from "../lib/supabaseClient";

export default function Groups({ userId }) {
  const [grupos, setGrupos] = useState([]);
  const [meusGrupos, setMeusGrupos] = useState(new Set());
  const [carregando, setCarregando] = useState(true);
  const [novoNome, setNovoNome] = useState("");
  const [mostrarForm, setMostrarForm] = useState(false);

  const carregar = async () => {
    setCarregando(true);
    const { data: gruposData } = await supabase
      .from("groups")
      .select("*")
      .order("criado_em", { ascending: false });

    const { data: membresias } = await supabase
      .from("group_memberships")
      .select("grupo_id")
      .eq("user_id", userId);

    setGrupos(gruposData || []);
    setMeusGrupos(new Set((membresias || []).map((m) => m.grupo_id)));
    setCarregando(false);
  };

  useEffect(() => {
    carregar();
  }, []);

  const alternarMembresia = async (grupoId) => {
    if (meusGrupos.has(grupoId)) {
      await supabase.from("group_memberships").delete().eq("grupo_id", grupoId).eq("user_id", userId);
    } else {
      await supabase.from("group_memberships").insert({ grupo_id: grupoId, user_id: userId });
    }
    carregar();
  };

  const criarGrupo = async (e) => {
    e.preventDefault();
    if (!novoNome.trim()) return;
    const { error } = await supabase.from("groups").insert({
      nome: novoNome.trim(),
      tipo: "cidade_igreja",
      moderador_id: userId,
    });
    if (!error) {
      setNovoNome("");
      setMostrarForm(false);
      carregar();
    }
  };

  return (
    <div className="space-y-3 pt-1">
      <div className="flex items-center justify-between mb-1">
        <p className="text-[16px] text-[#1E4B8F]" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
          Grupos por igreja e cidade
        </p>
        <button
          onClick={() => setMostrarForm((v) => !v)}
          className="w-7 h-7 rounded-full bg-[#1E4B8F] text-white flex items-center justify-center"
        >
          <Plus size={16} />
        </button>
      </div>

      {mostrarForm && (
        <form onSubmit={criarGrupo} className="flex gap-2 bg-white border border-[#1E4B8F]/10 rounded-xl p-2.5">
          <input
            value={novoNome}
            onChange={(e) => setNovoNome(e.target.value)}
            placeholder="Nome do grupo (ex: Maricá, RJ)"
            className="flex-1 text-[13px] outline-none px-1"
          />
          <button type="submit" className="text-[12px] font-semibold text-[#1E4B8F] px-2">
            Criar
          </button>
        </form>
      )}

      {carregando && <p className="text-center text-[12px] text-[#3E5772]/50 py-6">Carregando grupos...</p>}

      {grupos.map((g) => (
        <div key={g.id} className="bg-white border border-[#1E4B8F]/10 rounded-xl p-3.5 flex items-center justify-between">
          <div>
            <p className="text-[13.5px] font-semibold text-[#1E4B8F]">{g.nome}</p>
            {g.descricao && <p className="text-[11px] text-[#3E5772]/55">{g.descricao}</p>}
          </div>
          <button
            onClick={() => alternarMembresia(g.id)}
            className={`text-[11.5px] font-semibold px-3 py-1.5 rounded-full ${
              meusGrupos.has(g.id) ? "bg-[#1E4B8F]/10 text-[#1E4B8F]" : "bg-[#5FA8E8]/25 text-[#1E4B8F]"
            }`}
          >
            {meusGrupos.has(g.id) ? "Sair" : "Entrar"}
          </button>
        </div>
      ))}
    </div>
  );
}
