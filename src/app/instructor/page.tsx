'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { GROUPS, STUDENTS, Group } from '@/data/mockData'
import { MISSIONS, LEVEL_NAMES, TYPE_LABELS, TYPE_COLORS } from '@/data/missions'

export default function InstructorPanel() {
  const router = useRouter()
  const [groups, setGroups] = useState(GROUPS)
  const [selected, setSelected] = useState<Group | null>(null)

  useEffect(() => {
    if (localStorage.getItem('tk_role') !== 'instructor') router.push('/')
  }, [router])

  const getStudents = (g: Group) => STUDENTS.filter(s => g.studentIds.includes(s.id))
  const getMission = (id: number) => MISSIONS.find(m => m.id === id)
  const advance = (gid: string) => setGroups(p => p.map(g => g.id !== gid ? g : { ...g, currentMissionId: Math.min(g.currentMissionId+1, 48) }))

  const headerStyle = {background:'linear-gradient(135deg, #FF7A00 0%, #B05200 100%)',padding:'16px 24px',display:'flex',alignItems:'center',justifyContent:'space-between',boxShadow:'0 2px 12px rgba(255,140,0,0.3)'}
  const cardStyle = {background:'white',borderRadius:20,border:'1px solid #e5e7eb',overflow:'hidden',marginBottom:10,boxShadow:'0 2px 12px rgba(0,0,0,0.05)'}

  if (selected) {
    const students = getStudents(selected)
    const mission = getMission(selected.currentMissionId)
    const c = mission ? TYPE_COLORS[mission.type] : TYPE_COLORS.construir
    return (
      <div style={{minHeight:'100vh',background:'#F0F2F5'}}>
        <div style={headerStyle}>
          <div style={{display:'flex',alignItems:'center',gap:12}}>
            <button onClick={() => setSelected(null)} style={{background:'rgba(255,255,255,0.2)',border:'none',borderRadius:50,padding:'7px 14px',color:'white',fontSize:13,fontWeight:600,cursor:'pointer'}}>← Grupos</button>
            <div style={{fontSize:17,fontWeight:900,color:'white'}}>{selected.name}</div>
          </div>
          <button onClick={() => { window.open('https://meet.jit.si/' + selected.roomId, '_blank') }} style={{background:'white',color:'#B05200',border:'none',borderRadius:50,padding:'8px 18px',fontSize:13,fontWeight:800,cursor:'pointer'}}>
            📹 Entrar a clase
          </button>
        </div>
        <div style={{maxWidth:720,margin:'0 auto',padding:'24px 16px'}}>
          {mission && (
            <div style={{...cardStyle,border:`2px solid ${c.border}`,padding:'20px',marginBottom:16}}>
              <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:10}}>
                <span style={{fontSize:10,fontWeight:800,padding:'3px 10px',borderRadius:50,background:c.bg,color:c.text}}>{TYPE_LABELS[mission.type]}</span>
                <span style={{fontSize:12,color:'#6B6B6B'}}>Semana {mission.week} · Clase {mission.clase} de 16</span>
              </div>
              <div style={{fontSize:18,fontWeight:900,color:'#1A1200',marginBottom:8}}>{mission.title}</div>
              <div style={{fontSize:13,color:'#6B6B6B',background:'#F0F2F5',padding:'12px',borderRadius:12,lineHeight:1.6,marginBottom:14}}>{mission.scenario}</div>
              <div style={{display:'flex',gap:8}}>
                <button onClick={() => advance(selected.id)} style={{background:'linear-gradient(135deg,#FF7A00,#FFB020)',color:'white',border:'none',borderRadius:50,padding:'10px 20px',fontSize:13,fontWeight:800,cursor:'pointer',flex:1}}>
                  ✓ Marcar como completada → siguiente
                </button>
              </div>
            </div>
          )}
          {students.map(s => {
            const lm = MISSIONS.filter(m => m.level === s.level)
            const done = s.completedMissions.filter(id => lm.some(m => m.id === id)).length
            const pct = Math.round((done/lm.length)*100)
            return (
              <div key={s.id} style={{...cardStyle,padding:'18px'}}>
                <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:12}}>
                  <div style={{width:44,height:44,borderRadius:'50%',background:'linear-gradient(135deg,#FF7A00,#FFB020)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:18,fontWeight:900,color:'white'}}>{s.name[0]}</div>
                  <div>
                    <div style={{fontWeight:800,fontSize:15,color:'#1A1200'}}>{s.name}</div>
                    <div style={{fontSize:12,color:'#6B6B6B'}}>{s.age} años · @{s.username} · {LEVEL_NAMES[s.level]}</div>
                  </div>
                  <div style={{marginLeft:'auto',fontSize:13,fontWeight:800,color:'#FF8C00'}}>{pct}%</div>
                </div>
                <div style={{height:6,background:'#F0F2F5',borderRadius:3,overflow:'hidden',marginBottom:6}}>
                  <div style={{height:'100%',background:'linear-gradient(90deg,#FF7A00,#FFB020)',borderRadius:3,width:`${pct}%`}} />
                </div>
                <div style={{display:'flex',justifyContent:'space-between',fontSize:11,color:'#6B6B6B'}}>
                  <span>{done}/{lm.length} misiones completadas</span>
                  <span>WhatsApp: {s.parentWhatsapp}</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div style={{minHeight:'100vh',background:'#F0F2F5'}}>
      <div style={headerStyle}>
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <div style={{fontSize:28}}>💻</div>
          <div>
            <div style={{fontSize:18,fontWeight:900,color:'white'}}>TecnoKids — Panel Instructor</div>
            <div style={{fontSize:12,color:'rgba(255,255,255,0.75)'}}>{groups.length} grupos · {STUDENTS.length} alumnos activos</div>
          </div>
        </div>
        <button onClick={() => { localStorage.clear(); router.push('/') }} style={{background:'rgba(255,255,255,0.2)',border:'none',borderRadius:50,padding:'7px 16px',color:'white',fontSize:13,fontWeight:600,cursor:'pointer'}}>Salir</button>
      </div>

      <div style={{maxWidth:720,margin:'0 auto',padding:'24px 16px'}}>
        {/* Stats */}
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:10,marginBottom:20}}>
          {[{l:'Alumnos',v:STUDENTS.length,e:'👥'},{l:'Grupos',v:groups.length,e:'📚'},{l:'Misiones',v:48,e:'🎯'}].map(s => (
            <div key={s.l} style={{background:'white',borderRadius:16,padding:'16px',textAlign:'center',boxShadow:'0 2px 12px rgba(0,0,0,0.07)'}}>
              <div style={{fontSize:24,marginBottom:6}}>{s.e}</div>
              <div style={{fontSize:26,fontWeight:900,color:'#FF8C00'}}>{s.v}</div>
              <div style={{fontSize:11,color:'#6B6B6B',marginTop:2}}>{s.l}</div>
            </div>
          ))}
        </div>

        <div style={{fontSize:12,fontWeight:800,color:'#6B6B6B',textTransform:'uppercase',letterSpacing:'0.06em',marginBottom:10}}>Mis grupos</div>
        {groups.map(g => {
          const students = getStudents(g)
          const mission = getMission(g.currentMissionId)
          const lvl = students[0]?.level || 'basico'
          const lvlColors: Record<string,{bg:string,text:string}> = {basico:{bg:'#FFF4E6',text:'#B05200'},intermedio:{bg:'#E6F1FB',text:'#0C447C'},avanzado:{bg:'#EEEDFE',text:'#3C3489'}}
          const lc = lvlColors[lvl]
          return (
            <div key={g.id} style={cardStyle}>
              <div style={{padding:'16px 18px',display:'flex',alignItems:'center',gap:12}}>
                <div style={{flex:1}}>
                  <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:4}}>
                    <div style={{fontSize:14,fontWeight:800,color:'#1A1200'}}>{students.map(s=>s.name.split(' ')[0]).join(' & ')}</div>
                    <span style={{fontSize:10,fontWeight:800,padding:'2px 9px',borderRadius:50,background:lc.bg,color:lc.text}}>{LEVEL_NAMES[lvl]}</span>
                  </div>
                  <div style={{fontSize:12,color:'#6B6B6B'}}>{g.schedule} · {g.time} — {mission?.title || 'Sin misión'}</div>
                </div>
                <div style={{display:'flex',gap:8}}>
                  <button onClick={() => setSelected(g)} style={{background:'#F0F2F5',border:'none',borderRadius:50,padding:'8px 16px',fontSize:12,fontWeight:700,cursor:'pointer',color:'#374151'}}>
                    Ver grupo
                  </button>
                  <button onClick={() => { setSelected(g); window.open('https://meet.jit.si/'+g.roomId,'_blank') }} style={{background:'linear-gradient(135deg,#FF7A00,#FFB020)',border:'none',borderRadius:50,padding:'8px 16px',fontSize:12,fontWeight:800,cursor:'pointer',color:'white',boxShadow:'0 2px 8px rgba(255,140,0,0.3)'}}>
                    📹 Clase
                  </button>
                </div>
              </div>
              <div style={{padding:'10px 18px',background:'#FFF4E6',borderTop:'1px solid #FFE5B4',display:'flex',gap:20}}>
                {students.map(s => {
                  const lm = MISSIONS.filter(m=>m.level===s.level)
                  const done = s.completedMissions.filter(id=>lm.some(m=>m.id===id)).length
                  return (
                    <div key={s.id} style={{display:'flex',alignItems:'center',gap:6}}>
                      <div style={{width:20,height:20,borderRadius:'50%',background:'linear-gradient(135deg,#FF7A00,#FFB020)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:9,fontWeight:900,color:'white'}}>{s.name[0]}</div>
                      <span style={{fontSize:11,color:'#B05200',fontWeight:600}}>{s.name.split(' ')[0]}: {done}/{lm.length}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}

        {/* Mission bank */}
        <div style={{fontSize:12,fontWeight:800,color:'#6B6B6B',textTransform:'uppercase',letterSpacing:'0.06em',margin:'20px 0 10px'}}>Banco de 48 misiones</div>
        {(['basico','intermedio','avanzado'] as const).map(lvl => (
          <details key={lvl} style={{background:'white',borderRadius:16,border:'1px solid #e5e7eb',marginBottom:8,overflow:'hidden',boxShadow:'0 2px 8px rgba(0,0,0,0.04)'}}>
            <summary style={{padding:'14px 18px',cursor:'pointer',fontSize:14,fontWeight:800,color:'#FF8C00',userSelect:'none'}}>
              {LEVEL_NAMES[lvl]} — {MISSIONS.filter(m=>m.level===lvl).length} misiones
            </summary>
            <div style={{padding:'0 18px 16px'}}>
              {MISSIONS.filter(m=>m.level===lvl).map(m => (
                <div key={m.id} style={{padding:'10px 0',borderTop:'1px solid #f3f4f6',display:'flex',gap:10}}>
                  <span style={{fontSize:9,fontWeight:800,padding:'2px 7px',borderRadius:50,background:TYPE_COLORS[m.type].bg,color:TYPE_COLORS[m.type].text,flexShrink:0,alignSelf:'flex-start',marginTop:2,whiteSpace:'nowrap'}}>{TYPE_LABELS[m.type]}</span>
                  <div>
                    <div style={{fontSize:13,fontWeight:700,color:'#1A1200'}}>{m.title}</div>
                    <div style={{fontSize:11,color:'#6B6B6B'}}>Sem {m.week} · Clase {m.clase}</div>
                  </div>
                </div>
              ))}
            </div>
          </details>
        ))}
      </div>
    </div>
  )
}
