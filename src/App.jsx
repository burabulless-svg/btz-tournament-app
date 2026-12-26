import React, { useState } from 'react';
import { Trophy, Swords, Send, ShieldCheck, Gamepad2 } from 'lucide-react';

const TOURNAMENTS = [
  { id: 1, game: 'eFootball Mobile', format: '1v1 Knockout', prize: '500 ETB', status: 'Open' },
  { id: 2, game: 'Dream League Soccer (DLS)', format: '1v1 Cup', prize: '300 ETB', status: 'Live' },
  { id: 3, game: 'eFootball Mobile', format: 'BTZ Masters', prize: '1,000 ETB', status: 'Soon' },
];

export default function App() {
  const [tab, setTab] = useState('tournaments');
  const [joinedIds, setJoinedIds] = useState([]);
  const [opponentTag, setOpponentTag] = useState('');
  const [selectedGame, setSelectedGame] = useState('DLS');
  const [challenges, setChallenges] = useState([
    { id: 1, game: 'DLS', tag: '@Bura_FC', status: 'Waiting' },
  ]);

  const toggleJoin = (id) => {
    setJoinedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const sendChallenge = (e) => {
    e.preventDefault();
    const cleanTag = opponentTag.trim();
    if (!cleanTag) return;
    setChallenges((prev) => [
      { id: Date.now(), game: selectedGame, tag: cleanTag, status: 'Pending' },
      ...prev,
    ]);
    setOpponentTag('');
  };

  return (
    <div className="min-h-screen bg-[#07090d] text-white flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-[#0d1117]/95 backdrop-blur border-b border-red-600/40 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-red-600 via-black to-emerald-600 border border-emerald-400/50 flex items-center justify-center">
            <Trophy className="w-5 h-5 text-emerald-300" />
          </div>
          <div>
            <h1 className="font-black tracking-wider text-base leading-none">BTZ</h1>
            <p className="text-[11px] text-emerald-400 font-medium">Tournament Zone</p>
          </div>
        </div>
        <span className="text-xs px-2.5 py-1 rounded-full bg-red-600/20 border border-red-500/50 text-red-300 font-semibold">
          DLS • eFootball
        </span>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 space-y-4 max-w-xl w-full mx-auto">
        {tab === 'tournaments' && (
          <section className="space-y-3">
            <div className="rounded-2xl p-4 bg-gradient-to-r from-red-950/80 via-[#11161f] to-emerald-950/80 border border-white/10">
              <p className="text-xs uppercase tracking-widest text-emerald-400 font-bold">Official Brackets</p>
              <h2 className="text-lg font-extrabold mt-0.5">BTZ ውድድሮች</h2>
              <p className="text-xs text-slate-300 mt-1">
                በDLS እና eFootball ውድድሮች ይመዝገቡ፣ 1v1 ይፈታተኑ።
              </p>
            </div>

            {TOURNAMENTS.map((t) => {
              const joined = joinedIds.includes(t.id);
              return (
                <div
                  key={t.id}
                  className="rounded-2xl bg-[#11161f] border border-white/10 p-4 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <Gamepad2 className="w-4 h-4 text-red-400" />
                      <h3 className="font-bold text-sm">{t.game}
