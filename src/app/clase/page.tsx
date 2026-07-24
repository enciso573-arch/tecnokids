'use client'
import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { STUDENTS, GROUPS, Student, Group } from '@/data/mockData'
import { MISSIONS, TYPE_COLORS, TYPE_LABELS, LEVEL_NAMES } from '@/data/missions'

declare global { interface Window { JitsiMeetExternalAPI: any } }

export default function ClasePage() {
  const router = useRouter()
  const jitsiRef = useRef<HTMLDivElement>(null)
  const apiRef = useRef<any>(null)
  const [student, setStudent] = useState<Student | null>(null)
  const [group, setGroup] = useState<Group | null>(null)
  const [jitsiReady, setJitsiReady] = useState(false)
  const [tab, setTab] = useState<'mision'|'pasos'>('mision')

  useEffect(() => {
    const sid = localStorage.getItem('tk_student_id')
    if (!sid) { router.push('/'); return }
    const s = STUDENTS.find(x => x.id === sid)
    if (!s) { router.push('/'); return }
    setStudent(s)
    setGroup(GROUPS.find(g => g.id === s.groupId) || null)
  }, [router])

  useEffect(() => {
    if (!group || !jitsiRef.current) return
    const script = document.createElement('script')
    script.src = 'https://meet.jit.si/external_api.js'
    script.onload = () => {
      if (!jitsiRef.current) return
      apiRef.current = new window.JitsiMeetExternalAPI('meet.jit.si', {
        roomName: group.roomId,
        parentNode: jitsiRef.current,
        width: '100%', height: '100%',
        configOverwrite: { startWithAudioMuted: true, prejoinPageEnabled: false, disableDeepLinking: true },
        interfaceConfigOverwrite: { TOOLBAR_BUTTONS:['microphone','camera','fullscreen','hangup','tileview'], SHOW_JITSI_WATERMARK:false, APP_NAME:'TecnoKids' },
        userInfo: { displayName: student?.name || 'Alumno' },
      })
      setJitsiReady(true)
    }
    document.head.appendChild(script)
    return () => { apiRef.current?.dispose(); script.remove() }
  }, [group, student])

  if (!student || !group) return (
    <div style={{display:'flex',alignItems:'center',justifyContent:'center',height:'100vh',background:'#0F0B00',color:'white',flexDirection:'column',gap:12}}>
      <div style={{fontSize:40}}>💻</div><div>Cargando tu aula...</div>
    </div>
  )

  const mission = MISSIONS.find(m => m.id === group.currentMissionId)
  if (!mission) return null
  const c = TYPE_COLORS[mission.type]
  const lm = MISSIONS.filter(m => m.level === student.level)
  const done = student.completedMissions.filter(id => lm.some(m => m.id === id)).length
  const pct = Math.round((done / lm.length) * 100)

  return (
    <div style={{height:'100vh',display:'flex',flexDirection:'column',background:'#0F0B00',overflow:'hidden'}}>
      {/* Top bar — Bastión orange */}
      <div style={{background:'linear-gradient(135deg,#FF7A00,#B05200)',padding:'10px 16px',display:'flex',alignItems:'center',gap:12,flexShrink:0}}>
        <div style={{fontSize:17,fontWeight:900,color:'white'}}>💻 TecnoKids</div>
        <div style={{width:1,height:20,background:'rgba(255,255,255,0.25)'}} />
        <div style={{fontSize:13,color:'rgba(255,255,255,0.85)',flex:1}}>{student.name} · {LEVEL_NAMES[student.level]}</div>
        <div style={{fontSize:11,color:'rgba(255,255,255,0.7)',background:'rgba(255,255,255,0.1)',padding:'4px 10px',borderRadius:50}}>Misión {mission.clase}/16</div>
        <button onClick={() => router.push('/alumno')} style={{background:'rgba(255,255,255,0.15)',border:'none',borderRadius:50,padding:'6px 14px',color:'white',fontSize:12,fontWeight:600,cursor:'pointer'}}>← Salir</button>
      </div>

      <div style={{flex:1,display:'grid',gridTemplateColumns:'1fr 340px',overflow:'hidden'}}>
        {/* Video */}
        <div style={{position:'relative',background:'#1a1200',overflow:'hidden'}}>
          <div ref={jitsiRef} style={{width:'100%',height:'100%'}} />
          {!jitsiReady && (
            <div style={{position:'absolute',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',color:'white',gap:16,background:'#1a1200'}}>
              <div style={{fontSize:52}}>📹</div>
              <div style={{fontSize:18,fontWeight:800}}>Conectando a la clase...</div>
              <div style={{fontSize:13,color:'rgba(255,255,255,0.5)'}}>La videollamada aparecerá en un momento</div>
              <div style={{fontSize:11,color:'rgba(255,176,32,0.6)',padding:'8px 16px',background:'rgba(255,140,0,0.1)',borderRadius:50,border:'1px solid rgba(255,140,0,0.2)'}}>
                Sala: {group.roomId}
              </div>
            </div>
          )}
        </div>

        {/* Mission panel */}
        <div style={{background:'#1a1200',display:'flex',flexDirection:'column',overflow:'hidden',borderLeft:'1px solid rgba(255,140,0,0.15)'}}>
          <div style={{padding:'16px',borderBottom:'1px solid rgba(255,140,0,0.1)',flexShrink:0}}>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:10}}>
              <span style={{fontSize:10,fontWeight:800,padding:'3px 10px',borderRadius:50,background:c.bg,color:c.text}}>{TYPE_LABELS[mission.type]}</span>
              <span style={{fontSize:11,color:'rgba(255,255,255,0.3)'}}>Sem {mission.week} · Clase {mission.clase}</span>
            </div>
            <div style={{fontSize:15,fontWeight:900,color:'white',lineHeight:1.3,marginBottom:10}}>{mission.title}</div>
            <div style={{display:'flex',gap:4}}>
              {(['mision','pasos'] as const).map(t => (
                <button key={t} onClick={() => setTab(t)} style={{
                  flex:1,padding:'7px',borderRadius:10,border:'none',fontSize:12,fontWeight:700,cursor:'pointer',
                  background: tab===t ? 'rgba(255,140,0,0.15)' : 'transparent',
                  color: tab===t ? '#FFB020' : 'rgba(255,255,255,0.3)',
                  borderBottom: tab===t ? '2px solid #FF8C00' : '2px solid transparent',
                }}>
                  {t === 'mision' ? '📜 Misión' : '✅ Pasos'}
                </button>
              ))}
            </div>
          </div>

          <div style={{flex:1,overflow:'auto',padding:'16px'}}>
            {tab === 'mision' ? (
              <>
                <div style={{background:c.bg,borderLeft:`3px solid ${c.border}`,borderRadius:'0 10px 10px 0',padding:'10px 12px',marginBottom:14}}>
                  <div style={{fontSize:11,fontWeight:800,color:c.text,marginBottom:4}}>El escenario</div>
                  <div style={{fontSize:12,color:c.text,lineHeight:1.6,opacity:0.9}}>{mission.scenario}</div>
                </div>
                <div style={{marginBottom:14}}>
                  <div style={{fontSize:10,fontWeight:800,color:'rgba(255,255,255,0.3)',textTransform:'uppercase',letterSpacing:'0.06em',marginBottom:8}}>Atajos clave</div>
                  <div style={{display:'flex',flexWrap:'wrap',gap:4}}>
                    {mission.keys.map((k,i) => (
                      <span key={i} style={{fontSize:11,padding:'3px 8px',borderRadius:50,background:'rgba(255,140,0,0.1)',color:'#FFB020',fontFamily:'monospace',border:'1px solid rgba(255,140,0,0.2)'}}>{k}</span>
                    ))}
                  </div>
                </div>
                <div style={{background:'rgba(0,191,160,0.1)',border:'1px solid rgba(0,191,160,0.25)',borderRadius:12,padding:'10px 12px'}}>
                  <div style={{fontSize:10,fontWeight:800,color:'#00BFA0',marginBottom:3}}>🏆 Tu logro</div>
                  <div style={{fontSize:12,color:'rgba(255,255,255,0.8)',lineHeight:1.5}}>{mission.logro}</div>
                </div>
              </>
            ) : (
              <div>
                <div style={{fontSize:10,fontWeight:800,color:'rgba(255,255,255,0.3)',textTransform:'uppercase',letterSpacing:'0.06em',marginBottom:14}}>Sigue estos pasos</div>
                {mission.steps.map((s,i) => (
                  <div key={i} style={{display:'flex',gap:10,marginBottom:14,alignItems:'flex-start'}}>
                    <div style={{width:24,height:24,borderRadius:'50%',background:'rgba(255,140,0,0.15)',border:'1px solid rgba(255,140,0,0.3)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:11,fontWeight:800,color:'#FFB020',flexShrink:0,marginTop:1}}>{i+1}</div>
                    <div style={{fontSize:13,color:'rgba(255,255,255,0.8)',lineHeight:1.5}}>{s}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={{padding:'12px 16px',borderTop:'1px solid rgba(255,140,0,0.1)',flexShrink:0}}>
            <div style={{display:'flex',justifyContent:'space-between',fontSize:11,color:'rgba(255,255,255,0.3)',marginBottom:6}}>
              <span>Progreso</span><span>{done}/{lm.length}</span>
            </div>
            <div style={{height:4,background:'rgba(255,255,255,0.08)',borderRadius:2,overflow:'hidden'}}>
              <div style={{height:'100%',background:'linear-gradient(90deg,#FF7A00,#FFB020)',borderRadius:2,width:`${pct}%`}} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
