import React, { useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function AuthForm() {
  const [mode, setMode] = useState("entrar"); // 'entrar' | 'cadastrar'
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [nome, setNome] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro("");
    setCarregando(true);

    if (mode === "cadastrar") {
      const { data, error } = await supabase.auth.signUp({ email, password: senha });
      if (error) {
        setErro(error.message);
      } else if (data.user) {
        // cria a linha de perfil correspondente
        const { error: profileError } = await supabase
          .from("profiles")
          .insert({ id: data.user.id, nome: nome || email.split("@")[0] });
        if (profileError) setErro(profileError.message);
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password: senha });
      if (error) setErro(error.message);
    }

    setCarregando(false);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#DCE8F7] px-6">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-6 border border-[#1E4B8F]/10">
        <h1
          className="text-2xl text-[#1E4B8F] text-center mb-1"
          style={{ fontFamily: "'Fraunces', Georgia, serif" }}
        >
          Efatá
        </h1>
        <p className="text-center text-[12px] text-[#3E5772]/70 mb-6">"Abre-te." — Marcos 7:34</p>

        <form onSubmit={handleSubmit} className="space-y-3">
          {mode === "cadastrar" && (
            <input
              type="text"
              placeholder="Seu nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="w-full border border-[#1E4B8F]/20 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#1E4B8F]"
              required
            />
          )}
          <input
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-[#1E4B8F]/20 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#1E4B8F]"
            required
          />
          <input
            type="password"
            placeholder="Senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className="w-full border border-[#1E4B8F]/20 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#1E4B8F]"
            required
            minLength={6}
          />

          {erro && <p className="text-[12px] text-red-600">{erro}</p>}

          <button
            type="submit"
            disabled={carregando}
            className="w-full bg-[#1E4B8F] text-white rounded-lg py-2.5 text-sm font-semibold disabled:opacity-60"
          >
            {carregando ? "Aguarde..." : mode === "entrar" ? "Entrar" : "Criar conta"}
          </button>
        </form>

        <button
          onClick={() => setMode(mode === "entrar" ? "cadastrar" : "entrar")}
          className="w-full text-center text-[12.5px] text-[#1E4B8F] mt-4"
        >
          {mode === "entrar" ? "Não tem conta? Cadastre-se" : "Já tem conta? Entrar"}
        </button>
      </div>
    </div>
  );
}
