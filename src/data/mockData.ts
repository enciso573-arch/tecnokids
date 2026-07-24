export interface Student {
  id: string
  name: string
  age: number
  username: string
  pin: string
  level: 'basico' | 'intermedio' | 'avanzado'
  completedMissions: number[]
  groupId: string
  parentName: string
  parentWhatsapp: string
}

export interface Group {
  id: string
  name: string
  schedule: string
  days: string
  time: string
  studentIds: string[]
  currentMissionId: number
  roomId: string
}

export interface InstructorSession {
  username: string
  password: string
  name: string
}

export const INSTRUCTOR: InstructorSession = {
  username: 'instructor',
  password: 'tecnokids2025',
  name: 'Oswaldo',
}

export const STUDENTS: Student[] = [
  {
    id: 's1',
    name: 'Sofía García',
    age: 8,
    username: 'sofia',
    pin: '1234',
    level: 'basico',
    completedMissions: [1, 2, 3, 4, 5],
    groupId: 'g1',
    parentName: 'Mamá de Sofía',
    parentWhatsapp: '+52 322 000 0001',
  },
  {
    id: 's2',
    name: 'Diego Martínez',
    age: 9,
    username: 'diego',
    pin: '5678',
    level: 'basico',
    completedMissions: [1, 2, 3, 4, 5],
    groupId: 'g1',
    parentName: 'Papá de Diego',
    parentWhatsapp: '+52 322 000 0002',
  },
  {
    id: 's3',
    name: 'Mateo López',
    age: 10,
    username: 'mateo',
    pin: '2468',
    level: 'intermedio',
    completedMissions: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28],
    groupId: 'g2',
    parentName: 'Mamá de Mateo',
    parentWhatsapp: '+52 322 000 0003',
  },
  {
    id: 's4',
    name: 'Valentina Cruz',
    age: 9,
    username: 'valentina',
    pin: '1357',
    level: 'intermedio',
    completedMissions: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28],
    groupId: 'g2',
    parentName: 'Papá de Valentina',
    parentWhatsapp: '+52 322 000 0004',
  },
  {
    id: 's5',
    name: 'Renata Vega',
    age: 10,
    username: 'renata',
    pin: '9876',
    level: 'avanzado',
    completedMissions: Array.from({length: 37}, (_, i) => i + 1),
    groupId: 'g3',
    parentName: 'Mamá de Renata',
    parentWhatsapp: '+52 322 000 0005',
  },
  {
    id: 's6',
    name: 'Emilio Soto',
    age: 10,
    username: 'emilio',
    pin: '3141',
    level: 'avanzado',
    completedMissions: Array.from({length: 37}, (_, i) => i + 1),
    groupId: 'g3',
    parentName: 'Papá de Emilio',
    parentWhatsapp: '+52 322 000 0006',
  },
]

export const GROUPS: Group[] = [
  {
    id: 'g1',
    name: 'Grupo Lunes-Miércoles 4pm',
    schedule: 'Lunes y Miércoles',
    days: 'lunes,miercoles',
    time: '16:00',
    studentIds: ['s1', 's2'],
    currentMissionId: 6,
    roomId: 'tecnokids-grupo1',
  },
  {
    id: 'g2',
    name: 'Grupo Martes-Jueves 5:30pm',
    schedule: 'Martes y Jueves',
    days: 'martes,jueves',
    time: '17:30',
    studentIds: ['s3', 's4'],
    currentMissionId: 29,
    roomId: 'tecnokids-grupo2',
  },
  {
    id: 'g3',
    name: 'Grupo Viernes 7pm',
    schedule: 'Lunes y Viernes',
    days: 'lunes,viernes',
    time: '19:00',
    studentIds: ['s5', 's6'],
    currentMissionId: 38,
    roomId: 'tecnokids-grupo3',
  },
]

export function getStudentGroup(studentId: string): Group | undefined {
  const student = STUDENTS.find(s => s.id === studentId)
  if (!student) return undefined
  return GROUPS.find(g => g.id === student.groupId)
}

export function getGroupStudents(groupId: string): Student[] {
  const group = GROUPS.find(g => g.id === groupId)
  if (!group) return []
  return STUDENTS.filter(s => group.studentIds.includes(s.id))
}
