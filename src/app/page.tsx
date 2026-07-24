'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { STUDENTS, INSTRUCTOR } from '@/data/mockData'

export default function LoginPage() {
  const router = useRouter()
  const [username, setUsername] = useState('')
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 500))
    if (username === INSTRUCTOR.username && pin === INSTRUCTOR.password) {
      localStorage.setItem('tk_role', 'instructor')
      router.push('/instructor')
      return
    }
    const student = STUDENTS.find(s => s.username.toLowerCase() === username.toLowerCase() && s.pin === pin)
    if (student) {
      localStorage.setItem('tk_role', 'student')
      localStorage.setItem('tk_student_id', student.id)
      router.push('/alumno')
      return
    }
    setError('Usuario o PIN incorrecto. Pídele ayuda a tu instructor.')
    setLoading(false)
  }

  return (
    <div style={{
      minHeight:'100vh',
      background:'linear-gradient(150deg, #FF7A00 0%, #FFB020 45%, #00BFA0 100%)',
      display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:'20px',
    }}>
      {/* Logo */}
      <div style={{textAlign:'center',marginBottom:'32px'}}>
        <div style={{
          width:80,height:80,background:'rgba(255,255,255,0.2)',backdropFilter:'blur(10px)',
          borderRadius:'22px',display:'flex',alignItems:'center',justifyContent:'center',
          margin:'0 auto 14px',fontSize:36,border:'2px solid rgba(255,255,255,0.3)',
        }}>💻</div>
        <h1 style={{fontSize:34,fontWeight:900,color:'white',margin:0,textShadow:'0 2px 8px rgba(0,0,0,0.2)'}}>TecnoKids</h1>
        <p style={{fontSize:15,color:'rgba(255,255,255,0.85)',marginTop:6}}>Tu aula digital de computación</p>
      </div>

      {/* Card */}
      <div style={{
        background:'white',borderRadius:20,padding:'32px',
        width:'100%',maxWidth:380,
        boxShadow:'0 8px 40px rgba(0,0,0,0.2)',
      }}>
        <h2 style={{fontSize:20,fontWeight:800,color:'#1A1200',marginBottom:4}}>¡Bienvenido! 👋</h2>
        <p style={{fontSize:13,color:'#6B6B6B',marginBottom:24}}>Ingresa tu usuario y PIN para entrar a tu clase</p>
        <form onSubmit={handleLogin}>
          <div style={{marginBottom:14}}>
            <label style={{display:'block',fontSize:12,fontWeight:700,color:'#374151',marginBottom:5}}>Usuario</label>
            <input type="text" placeholder="tu-usuario" value={username} onChange={e=>setUsername(e.target.value)} required />
          </div>
          <div style={{marginBottom:22}}>
            <label style={{display:'block',fontSize:12,fontWeight:700,color:'#374151',marginBottom:5}}>PIN / Contraseña</label>
            <input type="password" placeholder="••••" value={pin} onChange={e=>setPin(e.target.value)} required />
          </div>
          {error && (
            <div style={{background:'#FEF2F2',border:'1px solid #FECACA',borderRadius:10,padding:'10px 14px',marginBottom:16,fontSize:12,color:'#991B1B'}}>{error}</div>
          )}
          <button type="submit" disabled={loading} style={{
            width:'100%',border:'none',borderRadius:50,padding:'14px',
            fontSize:16,fontWeight:800,cursor:loading?'not-allowed':'pointer',
            background:loading?'#9CA3AF':'linear-gradient(135deg, #FF7A00 0%, #FFB020 100%)',
            color:'white',boxShadow:loading?'none':'0 4px 16px rgba(255,140,0,0.4)',
            transition:'all 0.2s',
          }}>
            {loading ? 'Entrando...' : 'Entrar a mi clase →'}
          </button>
        </form>
        <div style={{marginTop:18,padding:'10px 14px',background:'#FFF4E6',borderRadius:10,fontSize:11,color:'#B05200',textAlign:'center'}}>
          ¿Olvidaste tu PIN? Escríbele a tu instructor por WhatsApp
        </div>
      </div>

      <div style={{marginTop:18,fontSize:11,color:'rgba(255,255,255,0.7)',textAlign:'center',lineHeight:1.7}}>
        Demo alumno: <strong style={{color:'white'}}>sofia</strong> / <strong style={{color:'white'}}>1234</strong>
        &nbsp;·&nbsp; Instructor: <strong style={{color:'white'}}>instructor</strong> / <strong style={{color:'white'}}>tecnokids2025</strong>
      </div>
    </div>
  )
}
