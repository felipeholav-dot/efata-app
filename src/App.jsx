import React, { useEffect, useState } from "react";
import { Home, Users, User } from "lucide-react";
import { supabase } from "./lib/supabaseClient";
import AuthForm from "./components/AuthForm";
import Feed from "./components/Feed";
import Groups from "./components/Groups";
import Profile from "./components/Profile";

export default function App() {
  const [session, setSession] = useState(undefined); // undefined = carregando
  const [tab, setTab] = useState("feed");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  if (session === undefined) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[#DCE8F7]">
        <p className="text-[13px] text-[#1E4B8F]">Carregando Efatá...</p>
      </div>
    );
  }

  if (!session) return <AuthForm />;

  const userId = session.user.id;

  return (
    <div className="min-h-screen w-full bg-[#DCE8F7] flex justify-center">
      <div className="w-full max-w-md bg-[#F3F7FC] min-h-screen flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#1E4B8F] via-[#2A5FA8] to-[#1E4B8F] px-5 pt-6 pb-4 relative overflow-hidden">
          <div className="absolute -right-6 -top-10 w-32 h-32 rounded-full bg-white/10 blur-xl" />
          <h1
            className="text-[22px] text-white tracking-wide relative"
            style={{ fontFamily: "'Fraunces', Georgia, serif" }}
          >
            Efatá
          </h1>
          <p className="text-[11px] text-[#BFD9F5] mt-0.5">"Abre-te." — Marcos 7:34</p>
        </div>

        {/* Conteúdo */}
        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-4">
          {tab === "feed" && <Feed userId={userId} />}
          {tab === "groups" && <Groups userId={userId} />}
          {tab === "profile" && <Profile userId={userId} />}
        </div>

        {/* Nav inferior */}
        <div className="bg-white border-t border-[#1E4B8F]/10 px-8 py-3 flex items-center justify-between sticky bottom-0">
          <button
            onClick={() => setTab("feed")}
            className={`flex flex-col items-center gap-0.5 ${tab === "feed" ? "text-[#1E4B8F]" : "text-[#3E5772]/35"}`}
          >
            <Home size={20} />
            <span className="text-[9.5px] font-medium">Início</span>
          </button>
          <button
            onClick={() => setTab("groups")}
            className={`flex flex-col items-center gap-0.5 ${tab === "groups" ? "text-[#1E4B8F]" : "text-[#3E5772]/35"}`}
          >
            <Users size={20} />
            <span className="text-[9.5px] font-medium">Grupos</span>
          </button>
          <button
            onClick={() => setTab("profile")}
            className={`flex flex-col items-center gap-0.5 ${tab === "profile" ? "text-[#1E4B8F]" : "text-[#3E5772]/35"}`}
          >
            <User size={20} />
            <span className="text-[9.5px] font-medium">Perfil</span>
          </button>
        </div>
      </div>
    </div>
  );
}
