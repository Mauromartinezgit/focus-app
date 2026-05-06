/**
 * components/TaskItem.jsx
 *
 * Una tarea individual con:
 * - Checkbox para completar
 * - Texto de la tarea
 * - Hora de creación
 * - Botón de eliminar (visible en hover)
 * - Drag & Drop con HTML5 Drag API nativa
 *
 * ─── DRAG & DROP — Cómo funciona ───────────────────────
 *
 * La HTML5 Drag API usa eventos nativos del navegador:
 *
 * draggable="true"     → le dice al browser que este elemento se puede arrastrar
 * onDragStart          → cuando el usuario empieza a arrastrar
 * onDragOver           → cuando un elemento arrastrado pasa POR ENCIMA de este
 * onDragLeave          → cuando el arrastrado sale de este elemento
 * onDrop               → cuando sueltan el arrastrado encima de este
 * onDragEnd            → cuando termina el drag (con o sin drop)
 *
 * El flujo es:
 * 1. Usuario empieza a arrastrar TaskItem A → onDragStart(A)
 * 2. Arrastra sobre TaskItem B → onDragOver(B) (se repite muchas veces)
 * 3. Suelta sobre B → onDrop(B) → reorder(A, B)
 * 4. Termina el drag → onDragEnd → limpiamos estados visuales
 *
 * dataTransfer es el "portapapeles" del drag & drop.
 * Guardamos el índice del item arrastrado ahí.
 */

import { useState } from 'react'

// Íconos inline SVG — sin librería, sin peso extra
function CheckIcon() {
  return (
    <svg viewBox="0 0 10 10" style={{ width: 10, height: 10 }} fill="none"
      stroke="#0F0F13" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="1.5,5.5 4,8 8.5,2.5" />
    </svg>
  )
}

function TrashIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M1.5 3.5h11M5 3.5V2h4v1.5M5.5 6v4.5M8.5 6v4.5M2.5 3.5l.8 8a1 1 0 001 .9h5.4a1 1 0 001-.9l.8-8"
        stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function DragHandleIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <circle cx="4.5" cy="4"  r="1.2" fill="currentColor" />
      <circle cx="4.5" cy="10" r="1.2" fill="currentColor" />
      <circle cx="4.5" cy="7"  r="1.2" fill="currentColor" />
      <circle cx="9.5" cy="4"  r="1.2" fill="currentColor" />
      <circle cx="9.5" cy="10" r="1.2" fill="currentColor" />
      <circle cx="9.5" cy="7"  r="1.2" fill="currentColor" />
    </svg>
  )
}

export default function TaskItem({
  task,
  index,
  onToggle,
  onDelete,
  onReorder,
  isDragDisabled = false, // true cuando hay filtro activo (no tendría sentido reordenar)
}) {
  const [isOver,    setIsOver]    = useState(false)
  const [isRemoving, setIsRemoving] = useState(false)

  // ── Eliminar con animación de salida ──
  const handleDelete = () => {
    setIsRemoving(true)
    setTimeout(() => onDelete(task.id), 220)
  }

  // ── Drag handlers ──────────────────────────────────────

  const handleDragStart = (e) => {
    // Guardamos el índice del elemento que estamos arrastrando
    // dataTransfer es el "portapapeles" del drag & drop
    e.dataTransfer.setData('text/plain', String(index))
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e) => {
    // IMPORTANTE: preventDefault() aquí es obligatorio.
    // Sin él, el browser no permite el drop (comportamiento default).
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    setIsOver(true)
  }

  const handleDragLeave = () => {
    setIsOver(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsOver(false)
    const fromIndex = parseInt(e.dataTransfer.getData('text/plain'), 10)
    if (fromIndex === index) return // soltó en sí mismo — no hacer nada
    onReorder(fromIndex, index)
  }

  const handleDragEnd = () => {
    setIsOver(false)
  }

  // ── Estilos dinámicos según estado ──────────────────────
  const taskBg     = task.done ? 'rgba(74,222,128,0.07)' : 'var(--surface)'
  const taskBorder = task.done ? 'rgba(74,222,128,0.15)' : 'var(--border)'

  return (
    <div
      draggable={!isDragDisabled}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onDragEnd={handleDragEnd}
      className="animate-slide-in group"  // 'group' de Tailwind activa estilos en hijos
      style={{
        display:      'flex',
        alignItems:   'center',
        gap:          12,
        background:   isOver ? 'var(--accent-dim)' : taskBg,
        border:       `1px solid ${isOver ? 'var(--accent)' : taskBorder}`,
        borderRadius: 'var(--radius)',
        padding:      '14px 16px',
        transition:   'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        transform:    isRemoving ? 'translateX(20px) scale(0.97)' : isOver ? 'translateY(-2px)' : 'none',
        opacity:      isRemoving ? 0 : 1,
        boxShadow:    isOver ? '0 4px 20px rgba(124,106,247,0.15)' : 'none',
        cursor:       isDragDisabled ? 'default' : 'grab',
      }}
      // Hover en el contenedor (sin drag)
      onMouseEnter={e => {
        if (!isOver && !task.done) {
          e.currentTarget.style.background   = 'var(--surface-2)'
          e.currentTarget.style.borderColor  = 'var(--border-2)'
          e.currentTarget.style.transform    = 'translateX(2px)'
        }
      }}
      onMouseLeave={e => {
        if (!isOver) {
          e.currentTarget.style.background   = task.done ? 'rgba(74,222,128,0.07)' : 'var(--surface)'
          e.currentTarget.style.borderColor  = task.done ? 'rgba(74,222,128,0.15)' : 'var(--border)'
          e.currentTarget.style.transform    = 'none'
        }
      }}
    >
      {/* Drag handle — solo visible cuando no hay filtro activo */}
      {!isDragDisabled && (
        <span
          className="drag-handle shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ color: 'var(--muted-2)' }}
          title="Arrastra para reordenar"
        >
          <DragHandleIcon />
        </span>
      )}

      {/* Checkbox */}
      <button
        onClick={() => onToggle(task.id)}
        className="shrink-0 flex items-center justify-center transition-all duration-200"
        style={{
          width:        20,
          height:       20,
          borderRadius: '50%',
          border:       `2px solid ${task.done ? 'var(--success)' : 'var(--border)'}`,
          background:   task.done ? 'var(--success)' : 'transparent',
          cursor:       'pointer',
        }}
        onMouseEnter={e => { if (!task.done) e.currentTarget.style.borderColor = 'var(--accent)' }}
        onMouseLeave={e => { if (!task.done) e.currentTarget.style.borderColor = 'var(--border)' }}
        aria-label={task.done ? 'Marcar como pendiente' : 'Marcar como completada'}
      >
        {task.done && <CheckIcon />}
      </button>

      {/* Texto */}
      <span
        className="flex-1 transition-all duration-200"
        style={{
          fontSize:       15,
          color:          task.done ? 'var(--muted)' : 'var(--text)',
          textDecoration: task.done ? 'line-through' : 'none',
          lineHeight:     1.4,
          userSelect:     'none', // evita selección accidental al arrastrar
        }}
      >
        {task.text}
      </span>

      {/* Hora */}
      <span style={{ fontSize: 11, color: 'var(--muted-2)', flexShrink: 0, userSelect: 'none' }}>
        {task.time}
      </span>

      {/* Botón eliminar — oculto, visible en hover */}
      <button
        onClick={handleDelete}
        className="shrink-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-150"
        style={{
          background:   'none',
          border:       'none',
          cursor:       'pointer',
          color:        'var(--muted-2)',
          padding:      4,
          borderRadius: 6,
        }}
        onMouseEnter={e => {
          e.currentTarget.style.color      = 'var(--danger)'
          e.currentTarget.style.background = 'var(--danger-dim)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.color      = 'var(--muted-2)'
          e.currentTarget.style.background = 'none'
        }}
        aria-label="Eliminar tarea"
      >
        <TrashIcon />
      </button>
    </div>
  )
}
