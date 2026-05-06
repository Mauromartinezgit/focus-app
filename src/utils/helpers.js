/**
 * utils/helpers.js
 *
 * Funciones puras sin side effects.
 * Fácil de testear unitariamente.
 * Fácil de importar en cualquier componente.
 */

/**
 * Genera un ID único usando timestamp + random string.
 * No necesitamos UUID completo para este caso.
 */
export function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
}

/**
 * Retorna la hora actual como string "HH:MM"
 */
export function getTime() {
  const now = new Date()
  const hh  = now.getHours().toString().padStart(2, '0')
  const mm  = now.getMinutes().toString().padStart(2, '0')
  return `${hh}:${mm}`
}

/**
 * Retorna el saludo según la hora del día.
 * Esta lógica no debe vivir en el componente.
 */
export function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Buenos días'
  if (h < 18) return 'Buenas tardes'
  return  'Buenas noches'
}

/**
 * Retorna la fecha formateada en español: "lunes, 12 may"
 */
export function getFormattedDate() {
  const now    = new Date()
  const days   = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado']
  const months = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic']
  return `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]}`
}

/**
 * Reordena un array moviendo el elemento de fromIndex a toIndex.
 * Inmutable: retorna un nuevo array, no muta el original.
 *
 * Por qué inmutable: React detecta cambios por referencia.
 * Si mutamos el array, React no sabe que cambió y no re-renderiza.
 */
export function reorder(list, fromIndex, toIndex) {
  const result  = [...list]               // copia superficial
  const [moved] = result.splice(fromIndex, 1) // extrae el elemento
  result.splice(toIndex, 0, moved)        // lo inserta en la nueva posición
  return result
}

/**
 * Filtra las tareas según el filtro activo.
 * Separar esta lógica del componente la hace testeable y reutilizable.
 */
export function filterTasks(tasks, filter) {
  if (filter === 'pending') return tasks.filter(t => !t.done)
  if (filter === 'done')    return tasks.filter(t =>  t.done)
  return tasks
}
