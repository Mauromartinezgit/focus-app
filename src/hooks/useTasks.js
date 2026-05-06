/**
 * hooks/useTasks.js
 *
 * Toda la lógica de negocio de las tareas en un solo lugar.
 *
 * Por qué extraer la lógica a un hook:
 * - El componente App queda limpio, solo renderiza
 * - La lógica es testeable sin montar componentes
 * - Si migramos a una API en el futuro, solo cambiamos este archivo
 * - Patrón estándar en equipos profesionales (también conocido como
 *   "separación de concerns" o "container/presenter pattern")
 */

import { useCallback, useMemo }  from 'react'
import { useLocalStorage }       from './useLocalStorage'
import { genId, getTime, reorder, filterTasks } from '../utils/helpers'

const STORAGE_KEY = 'focus_tasks_v1'

// Tareas de demo para primera visita
const DEMO_TASKS = [
  { id: genId(), text: 'Revisar el diseño del portfolio', done: true,  time: '09:00' },
  { id: genId(), text: 'Migrar la app a React + Tailwind', done: false, time: '10:15' },
  { id: genId(), text: 'Implementar drag & drop',          done: false, time: '11:00' },
  { id: genId(), text: 'Hacer commit en GitHub',           done: false, time: '12:00' },
]

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage(STORAGE_KEY, DEMO_TASKS)

  // useCallback: la función no se recrea en cada render.
  // Importa cuando pasas la función como prop a componentes hijo
  // (evita re-renders innecesarios).

  const addTask = useCallback((text) => {
    const trimmed = text.trim()
    if (!trimmed) return
    setTasks(prev => [
      { id: genId(), text: trimmed, done: false, time: getTime() },
      ...prev, // spread: los existentes van después
    ])
  }, [setTasks])

  const toggleTask = useCallback((id) => {
    // map retorna un nuevo array — inmutabilidad
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }, [setTasks])

  const deleteTask = useCallback((id) => {
    // filter retorna un nuevo array — inmutabilidad
    setTasks(prev => prev.filter(t => t.id !== id))
  }, [setTasks])

  const reorderTasks = useCallback((fromIndex, toIndex) => {
    setTasks(prev => reorder(prev, fromIndex, toIndex))
  }, [setTasks])

  // useMemo: solo recalcula cuando tasks cambia, no en cada render
  const stats = useMemo(() => {
    const total   = tasks.length
    const done    = tasks.filter(t => t.done).length
    const pending = total - done
    const pct     = total ? Math.round((done / total) * 100) : 0
    return { total, done, pending, pct }
  }, [tasks])

  return { tasks, stats, addTask, toggleTask, deleteTask, reorderTasks }
}
