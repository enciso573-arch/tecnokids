'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { STUDENTS, GROUPS, Student, Group } from '@/data/mockData'
import { MISSIONS, LEVEL_NAMES, TYPE_COLORS, TYPE_LABELS, Level } from '@/data/missions'

export default function AlumnoDashboard() {
  const router = useRouter()
  const [student, setStudent] = useState<Student | null>(null)
  const [group, setGroup] = useState<Group | null>(null)

  useEffect(() => {
    const role = localStorage.getItem('tk_role')
    const sid = localStorage.getItem('tk_student_id')
    if (role !== 'student' || !sid) { router.push('/'); return }
    const s = STUDENTS.find(x => x.id === sid)
    if (!s) { router.push('/'); return }
    setStudent(s)
    setGroup(GROUPS.find(g => g.id === s.groupId) || null)
  }, [router])

  if (!student) return <div style={{display:'flex',alignItems:'center',justifyContent:'center',height:'100vh',color:'#6B6B6B',flexDirection:'column',gap:12,background:'#F0F2F5'}}><div style={{fontSize:40}}>💻</div>Cargando...</div>

  const levelMissions = MISSIONS.filter(m => m.level === student.level)
  const total = levelMissions.length
  const completed = student.completedMissions.filter(id => levelMissions.some(m => m.id === id)).length
  const nextMission = levelMissions.find(m => !student.completedMissions.includes(m.id))
  const pct = Math.round((completed / total) * 100)
  const allLevels: Level[] = ['basico', 'intermedio', 'avanzado']
  const levelIndex = allLevels.indexOf(student.level)

  return (
    <div style={{minHeight:'100vh',background:'#F0F2F5',paddingBottom:40}}>
      {/* Header with Bastión gradient */}
      <div style={{background:'linear-gradient(135deg, #FF7A00 0%, #FFB020 100%)',padding:'20px 24px',display:'flex',alignItems:'center',justifyContent:'space-between',boxShadow:'0 2px 12px rgba(255,140,0,0.3)'}}>
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <div style={{width:40,height:40,background:'rgba(255,255,255,0.2)',borderRadius:12,display:'flex',alignItems:'center',justifyContent:'center',fontSize:20}}>💻</div>
          <div>
            <div style={{fontSize:17,fontWeight:900,color:'white'}}>TecnoKids</div>
            <div style={{fontSize:12,color:'rgba(255,255,255,0.8)'}}>Hola, {student.name.split(' ')[0]}</div>
          </div>
        </div>
        <button onClick={() => { localStorage.clear(); router.push('/') }} style={{background:'rgba(255,255,255,0.2)',border:'none',borderRadius:50,padding:'7px 16px',color:'white',fontSize:13,fontWeight:600,cursor:'pointer'}}>
          Salir
        </button>
      </div>

      <div style={{maxWidth:680,margin:'0 auto',padding:'20px 16px'}}>
        {/* Welcome + Entrar a clase */}
        <div style={{background:'white',borderRadius:20,padding:'20px',boxShadow:'0 2px 12px rgba(0,0,0,0.07)',marginBottom:14}}>
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:12}}>
            <div>
              <div style={{fontSize:22,fontWeight:900,color:'#1A1200',marginBottom:2}}>¡Hola, {student.name.split(' ')[0]}! 🚀</div>
              <div style={{fontSize:13,color:'#6B6B6B'}}>{LEVEL_NAMES[student.level]} · {group?.name}</div>
            </div>
            {group && (
              <button onClick={() => router.push('/clase')} style={{
                background:'linear-gradient(135deg, #FF7A00 0%, #FFB020 100%)',
                color:'white',border:'none',borderRadius:50,
                padding:'12px 22px',fontSize:14,fontWeight:800,cursor:'pointer',
                boxShadow:'0 4px 16px rgba(255,140,0,0.4)',display:'flex',alignItems:'center',gap:8,
              }}>
                📹 Entrar a clase
              </button>
            )}
          </div>
          {group && (
            <div style={{marginTop:14,padding:'10px 14px',background:'#FFF4E6',borderRadius:12,fontSize:13,color:'#B05200',fontWeight:500}}>
              📅 Próxima clase: {group.schedule} a las {group.time}
            </div>
          )}
        </div>

        {/* Progress */}
        <div style={{background:'white',borderRadius:20,padding:'20px',boxShadow:'0 2px 12px rgba(0,0,0,0.07)',marginBottom:14}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:14}}>
            <div style={{fontSize:15,fontWeight:800,color:'#1A1200'}}>Progreso — {LEVEL_NAMES[student.level]}</div>
            <div style={{fontSize:13,fontWeight:800,color:'#FF8C00'}}>{completed}/{total}</div>
          </div>
          <div style={{height:8,background:'#F0F2F5',borderRadius:4,overflow:'hidden',marginBottom:16}}>
            <div style={{height:'100%',background:'linear-gradient(90deg, #FF7A00, #FFB020)',borderRadius:4,width:`${pct}%`,transition:'width 0.5s'}} />
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(8,1fr)',gap:5}}>
            {levelMissions.map(m => {
              const done = student.completedMissions.includes(m.id)
              const cur = nextMission?.id === m.id
              return (
                <div key={m.id} title={m.title} style={{
                  aspectRatio:'1',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',
                  fontSize:9,fontWeight:800,
                  background: done ? 'linear-gradient(135deg,#FF7A00,#FFB020)' : cur ? '#FFF4E6' : '#F0F2F5',
                  color: done ? 'white' : cur ? '#B05200' : '#9CA3AF',
                  border: cur ? '2px solid #FF8C00' : '1px solid transparent',
                }}>
                  {done ? '✓' : m.clase}
                </div>
              )
            })}
          </div>
        </div>

        {/* Next mission */}
        {nextMission && (
          <div style={{background:'white',borderRadius:20,padding:'20px',border:'2px solid #FFB020',boxShadow:'0 4px 20px rgba(255,140,0,0.15)',marginBottom:14}}>
            <div style={{fontSize:11,fontWeight:800,color:'#6B6B6B',textTransform:'uppercase',letterSpacing:'0.06em',marginBottom:10}}>Próxima misión</div>
            <div style={{display:'flex',gap:14}}>
              <div style={{width:48,height:48,background:'#FFF4E6',borderRadius:14,display:'flex',alignItems:'center',justifyContent:'center',fontSize:22,flexShrink:0}}>
                {nextMission.type==='rescate'?'🚨':nextMission.type==='detective'?'🔍':nextMission.type==='velocidad'?'⚡':nextMission.type==='construir'?'🛠️':nextMission.type==='agente'?'🕵️':'🎓'}
              </div>
              <div>
                <div style={{display:'flex',gap:8,alignItems:'center',marginBottom:5}}>
                  <span style={{fontSize:10,fontWeight:800,padding:'2px 8px',borderRadius:50,background:TYPE_COLORS[nextMission.type].bg,color:TYPE_COLORS[nextMission.type].text}}>{TYPE_LABELS[nextMission.type]}</span>
                  <span style={{fontSize:11,color:'#9CA3AF'}}>Sem {nextMission.week} · Clase {nextMission.clase}</span>
                </div>
                <div style={{fontSize:15,fontWeight:800,color:'#1A1200',marginBottom:5}}>{nextMission.title}</div>
                <div style={{fontSize:12,color:'#6B6B6B',lineHeight:1.5}}>{nextMission.scenario}</div>
              </div>
            </div>
          </div>
        )}

        {/* Certificates */}
        <div style={{background:'white',borderRadius:20,padding:'20px',boxShadow:'0 2px 12px rgba(0,0,0,0.07)'}}>
          <div style={{fontSize:15,fontWeight:800,color:'#1A1200',marginBottom:4}}>Certificados</div>
          <div style={{fontSize:12,color:'#6B6B6B',marginBottom:16}}>Se desbloquean al completar cada nivel</div>
          {allLevels.map((lvl, idx) => {
            const earned = idx < levelIndex
            const inProgress = lvl === student.level
            const lm = MISSIONS.filter(m => m.level === lvl)
            return (
              <div key={lvl} style={{
                display:'flex',alignItems:'center',gap:14,padding:'14px',
                borderRadius:14,marginBottom:8,
                background: earned ? '#FFF4E6' : '#f9fafb',
                border: `1px solid ${earned ? '#FFB020' : '#e5e7eb'}`,
                opacity: (!earned && !inProgress) ? 0.5 : 1,
              }}>
                <div style={{fontSize:26}}>{earned?'🏆':inProgress?'📚':'🔒'}</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,fontWeight:800,color: earned?'#B05200':'#374151'}}>{LEVEL_NAMES[lvl]}</div>
                  <div style={{fontSize:11,color:'#6B6B6B'}}>
                    {earned?'Completado ✓':inProgress?`${completed} de ${lm.length} misiones`:'Completa el nivel anterior'}
                  </div>
                </div>
                {earned && (
                  <button style={{background:'linear-gradient(135deg,#FF7A00,#FFB020)',color:'white',border:'none',borderRadius:50,padding:'7px 14px',fontSize:11,fontWeight:700,cursor:'pointer'}}>
                    Descargar
                  </button>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
