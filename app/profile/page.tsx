"use client"

import { useState, useRef } from "react"
import { useUserStore } from "@/store/useUserStore"
import { User, Settings, LogOut, Award, Flame, BookOpen, Target, CalendarDays } from "lucide-react"

const LEVEL_REQUIREMENTS: Record<string, number> = {
  'A1': 150, // total lessons required
  'A2': 350,
  'B1': 650,
  'B2': 1050,
}

export default function ProfilePage() {
  const { xp, streak, completedLessons, name, setName, profilePhoto, setProfilePhoto, targetLevel, setTargetLevel } = useUserStore()
  const [isEditing, setIsEditing] = useState(false)
  const [tempName, setTempName] = useState(name)
  const [tempLevel, setTempLevel] = useState(targetLevel)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleSaveProfile = () => {
    if (tempName.trim()) {
      setName(tempName.trim())
    }
    setTargetLevel(tempLevel)
    setIsEditing(false)
  }

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setProfilePhoto(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  // Calculate Estimation
  const lessonsLeft = Math.max(0, (LEVEL_REQUIREMENTS[targetLevel] || 150) - completedLessons.length)
  const estimatedDays = Math.ceil(lessonsLeft / 2) // Assume 2 lessons a day
  const estimatedMonths = (estimatedDays / 30).toFixed(1)

  return (
    <main className="min-h-screen bg-slate-50 pb-24 relative">
      <div className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-800">Perfil</h1>
            <p className="text-slate-500">Seu progresso diário.</p>
          </div>
          <button onClick={() => setIsEditing(true)} className="w-12 h-12 bg-white border border-slate-100 rounded-[16px] flex items-center justify-center shadow-sm">
            <Settings className="w-6 h-6 text-slate-400" />
          </button>
        </div>

        {/* User Card */}
        <div className="bg-white rounded-[32px] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100 flex flex-col items-center text-center space-y-4">
          <div className="w-24 h-24 bg-pink-50 rounded-[32px] flex items-center justify-center border-4 border-white shadow-md overflow-hidden relative group">
            {profilePhoto ? (
               <img src={profilePhoto} alt="Profile" className="w-full h-full object-cover" />
            ) : (
               <User className="w-10 h-10 text-pink-500" />
            )}
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              ref={fileInputRef} 
              onChange={handlePhotoUpload} 
            />
            <div 
              className="absolute inset-0 bg-black/40 hidden group-active:flex items-center justify-center cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              <span className="text-white text-[10px] font-bold uppercase tracking-widest">Trocar</span>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">{name}</h2>
            <p className="text-pink-500 font-bold text-sm uppercase tracking-wider mt-1">Meta: {targetLevel}</p>
          </div>
        </div>

        {/* Fluency Goal Card */}
        <div className="bg-white rounded-[32px] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100">
           <div className="flex items-center justify-between mb-4">
             <h3 className="font-bold text-slate-800 flex items-center gap-2"><Target className="w-5 h-5 text-indigo-500" /> Plano de Fluência</h3>
             <span className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-indigo-100">{targetLevel}</span>
           </div>
           
           <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex items-center space-x-4">
             <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
               <CalendarDays className="w-6 h-6 text-slate-600" />
             </div>
             <div>
               <p className="text-slate-800 font-bold text-lg">~{estimatedMonths} meses</p>
               <p className="text-slate-500 text-sm">{estimatedDays} dias com 2 lições/dia</p>
             </div>
           </div>
           <div className="mt-4 w-full bg-slate-100 h-2 rounded-full overflow-hidden">
             <div className="bg-indigo-500 h-full rounded-full transition-all" style={{ width: `${Math.min(100, Math.max(0, (completedLessons.length / (LEVEL_REQUIREMENTS[targetLevel] || 150)) * 100))}%` }} />
           </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-[32px] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100 flex flex-col items-start space-y-4">
            <div className="w-12 h-12 bg-orange-50 rounded-[16px] flex items-center justify-center border border-orange-100">
              <Flame className="w-6 h-6 text-orange-500" />
            </div>
            <div>
              <div className="text-2xl font-black text-slate-800">{streak}</div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Dias Seguidos</div>
            </div>
          </div>
          <div className="bg-white rounded-[32px] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100 flex flex-col items-start space-y-4">
            <div className="w-12 h-12 bg-pink-50 rounded-[16px] flex items-center justify-center border border-pink-100">
              <Award className="w-6 h-6 text-pink-500" />
            </div>
            <div>
              <div className="text-2xl font-black text-slate-800">{xp}</div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Total XP</div>
            </div>
          </div>
          <div className="bg-white rounded-[32px] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100 flex flex-col items-start space-y-4 col-span-2">
            <div className="w-12 h-12 bg-emerald-50 rounded-[16px] flex items-center justify-center border border-emerald-100">
              <BookOpen className="w-6 h-6 text-emerald-500" />
            </div>
            <div>
              <div className="text-2xl font-black text-slate-800">{completedLessons.length}</div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Lições Concluídas</div>
            </div>
          </div>
        </div>

        {/* Settings list (mock) */}
        <div className="bg-white rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100 overflow-hidden mt-8">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center text-slate-800">
            <span className="font-bold">Lembrete Diário</span>
            <div className="w-12 h-6 bg-pink-500 rounded-full relative shadow-inner">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
            </div>
          </div>
          <div className="p-6 flex text-red-500 font-bold items-center space-x-3 cursor-pointer hover:bg-slate-50 transition-colors">
            <LogOut className="w-5 h-5" />
            <span>Sair da conta</span>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-[32px] p-6 w-full max-w-sm shadow-2xl border border-slate-100 flex flex-col items-center">
            <h3 className="text-xl font-bold text-slate-800 mb-6">Editar Perfil</h3>
            <div className="w-full space-y-4 mb-8">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">Nome</label>
                <input
                  type="text"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  className="w-full border-2 border-slate-200 rounded-2xl px-4 py-3 font-bold text-slate-800 text-lg focus:outline-none focus:border-pink-500 transition-colors"
                  placeholder="Seu nome"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">Meta de Fluência</label>
                <select
                  value={tempLevel}
                  onChange={(e) => setTempLevel(e.target.value)}
                  className="w-full border-2 border-slate-200 rounded-2xl px-4 py-3 font-bold text-slate-800 text-lg focus:outline-none focus:border-pink-500 transition-colors bg-white"
                >
                  <option value="A1">A1 (Básico)</option>
                  <option value="A2">A2 (Básico Avançado)</option>
                  <option value="B1">B1 (Intermediário)</option>
                  <option value="B2">B2 (Intermediário Avançado)</option>
                </select>
              </div>
            </div>
            <div className="flex w-full gap-4">
              <button
                onClick={() => {
                  setTempName(name)
                  setTempLevel(targetLevel)
                  setIsEditing(false)
                }}
                className="flex-1 py-3 rounded-2xl font-bold text-slate-500 bg-slate-100 hover:bg-slate-200"
              >
                Cancelar
              </button>
              <button
                onClick={handleSaveProfile}
                className="flex-1 py-3 rounded-2xl font-bold text-white bg-pink-500 hover:bg-pink-600 shadow-md"
              >
                Salvar
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
