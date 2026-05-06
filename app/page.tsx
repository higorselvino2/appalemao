"use client"

import { useUserStore } from "@/store/useUserStore"
import { courseModules } from "@/data/modules"
import { Button } from "@/components/ui/button"
import { Flame, Star, CheckCircle2, Sun, Moon } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function Home() {
  const { xp, streak, updateStreak, completedLessons, morningSessionDate, eveningSessionDate } = useUserStore()
  const [todayStr, setTodayStr] = useState("")

  useEffect(() => {
    updateStreak()
    setTodayStr(new Date().toISOString().split('T')[0])
  }, [updateStreak])

  const isMorningDone = morningSessionDate === todayStr;
  const isEveningDone = eveningSessionDate === todayStr;

  return (
    <main className="flex flex-col min-h-screen pb-24 bg-slate-50">
      {/* Dark Navy Header (Monumental Style) */}
      <div className="bg-slate-900 pt-12 pb-8 px-6 rounded-b-[40px] shadow-lg mb-2 shrink-0">
        <div className="flex flex-col gap-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white mb-1">Alemão A1</h1>
            <p className="text-slate-300 font-medium">Continue sua jornada!</p>
          </div>
          <div className="flex justify-between gap-4">
            <div className="bg-white/10 border border-white/10 text-white px-5 py-3 rounded-2xl flex flex-col items-start gap-1 font-semibold flex-1">
              <span className="text-slate-400 text-[10px] uppercase tracking-widest font-bold">Ofensiva</span>
              <div className="text-2xl flex items-center gap-2">🔥 {streak}</div>
            </div>
            <div className="bg-white/10 border border-white/10 text-white px-5 py-3 rounded-2xl flex flex-col items-start gap-1 font-semibold flex-1">
              <span className="text-slate-400 text-[10px] uppercase tracking-widest font-bold">Experiência</span>
              <div className="text-2xl flex items-center gap-2">💎 {xp}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-4 space-y-6">
        {/* Daily Routine */}
        <div className="bg-white rounded-[32px] p-6 flex flex-col space-y-4 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100">
          <h2 className="text-slate-800 font-bold text-lg mb-2">Rotina Diária</h2>
          <div className="flex gap-4">
             {/* Morning */}
             <div className={`flex-1 flex flex-col items-center justify-center py-4 rounded-[24px] border transition-colors ${isMorningDone ? 'bg-emerald-50 border-emerald-100' : 'bg-slate-50 border-slate-100'}`}>
               <Sun className={`w-8 h-8 mb-2 ${isMorningDone ? 'text-emerald-500' : 'text-amber-500'}`} strokeWidth={2.5} />
               <span className="text-slate-700 font-bold text-sm">Manhã</span>
               <span className={`text-[10px] uppercase tracking-widest font-bold mt-1 px-3 py-1 rounded-full ${isMorningDone ? 'bg-emerald-100 text-emerald-700' : 'bg-white text-slate-500 border border-slate-200'}`}>
                 {isMorningDone ? 'Feito' : 'Pendente'}
               </span>
             </div>
             {/* Evening */}
             <div className={`flex-1 flex flex-col items-center justify-center py-4 rounded-[24px] border transition-colors ${isEveningDone ? 'bg-emerald-50 border-emerald-100' : 'bg-slate-50 border-slate-100'}`}>
               <Moon className={`w-8 h-8 mb-2 ${isEveningDone ? 'text-emerald-500' : 'text-blue-500'}`} strokeWidth={2.5} />
               <span className="text-slate-700 font-bold text-sm">Noite</span>
               <span className={`text-[10px] uppercase tracking-widest font-bold mt-1 px-3 py-1 rounded-full ${isEveningDone ? 'bg-emerald-100 text-emerald-700' : 'bg-white text-slate-500 border border-slate-200'}`}>
                 {isEveningDone ? 'Feito' : 'Pendente'}
               </span>
             </div>
          </div>
        </div>

        {/* Course Path */}
        <div className="space-y-8">
          {courseModules.map((mod, index) => {
            const moduleLessonsCount = mod.lessons.length
            const completedInModule = mod.lessons.filter(l => completedLessons.includes(l.id)).length
            const progressPercent = Math.round((completedInModule / moduleLessonsCount) * 100) || 0

            return (
              <div key={mod.id} className="space-y-6">
                {/* Current Module Card */}
                <div className="bg-white rounded-[32px] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100 flex flex-col justify-between relative overflow-hidden">
                  <div className="relative z-10">
                    <div className="w-full h-32 rounded-2xl overflow-hidden mb-6 bg-slate-100">
                      <img 
                        src={`https://image.pollinations.ai/prompt/${encodeURIComponent('concept of ' + mod.description + ' clean minimalist geometric illustration vector style')}?width=600&height=300&nologo=true&seed=${mod.id}`} 
                        className="w-full h-full object-cover" 
                        alt={mod.title} 
                        loading="lazy" 
                        onError={(e) => { e.currentTarget.src = `https://picsum.photos/seed/${mod.id}/600/300`; e.currentTarget.onerror = null; }}
                      />
                    </div>
                    <div className="flex justify-between items-start mb-4">
                      <span className="bg-pink-50 text-pink-500 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">Módulo {index + 1}</span>
                      <span className="text-slate-400 font-bold text-sm">{progressPercent}%</span>
                    </div>
                    <h2 className="text-2xl font-bold mb-2 text-slate-800">{mod.title}</h2>
                    <p className="text-slate-500 text-sm max-w-sm leading-relaxed">{mod.description}</p>
                  </div>
                  
                  <div className="mt-8 space-y-4 relative z-10">
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div className="bg-pink-500 h-full rounded-full transition-all duration-700 ease-out" style={{ width: `${progressPercent}%` }}></div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-center space-y-4 py-6 relative">
                  {/* Vertical line connecting lessons */}
                  <div className="absolute top-0 bottom-0 left-1/2 w-1 -translate-x-1/2 bg-slate-200 rounded-full z-0" />
                  
                  {mod.lessons.map((lesson, lessonIndex) => {
                    const isCompleted = completedLessons.includes(lesson.id)
                    const previousLessonId = lessonIndex > 0 ? mod.lessons[lessonIndex - 1].id : null
                    const isPlayable = isCompleted || !previousLessonId || completedLessons.includes(previousLessonId) || (index === 0 && lessonIndex === 0)
                    
                    const offset = lessonIndex % 2 === 0 ? '-translate-x-10' : 'translate-x-10'

                    return (
                      <div key={lesson.id} className={`relative z-10 ${offset}`}>
                        <Link href={isPlayable ? `/lesson/${lesson.id}` : '#'}>
                          <div className="flex flex-col items-center group">
                            <div 
                              className={`w-[72px] h-[72px] rounded-full flex items-center justify-center border-[6px] transition-all duration-300 active:scale-95 ${
                                isCompleted 
                                  ? 'bg-emerald-500 border-white text-white shadow-lg' 
                                  : isPlayable
                                    ? 'bg-pink-500 border-white text-white shadow-xl scale-110'
                                    : 'bg-slate-100 border-white text-slate-400 cursor-not-allowed shadow-sm'
                              }`}
                            >
                              {isCompleted ? <CheckCircle2 className="w-8 h-8" /> : <Star className={`w-8 h-8 ${isPlayable ? 'fill-current' : ''}`} />}
                            </div>
                            
                            <div className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap bg-white border border-slate-100 px-4 py-2.5 rounded-2xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-20 pointer-events-none" style={{ left: lessonIndex % 2 === 0 ? 'calc(100% + 16px)' : 'auto', right: lessonIndex % 2 === 0 ? 'auto' : 'calc(100% + 16px)' }}>
                              <span className="text-sm font-bold text-slate-800">{lesson.title}</span>
                              <div className={`absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white border border-slate-100 transform rotate-45 ${lessonIndex % 2 === 0 ? '-left-1.5 border-r-0 border-t-0' : '-right-1.5 border-l-0 border-b-0'}`} />
                            </div>
                          </div>
                        </Link>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </main>
  )
}
