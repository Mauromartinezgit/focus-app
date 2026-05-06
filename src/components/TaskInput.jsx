/**
 * components/TaskInput.jsx
 *
 * Input controlado + botón de agregar.
 *
 * "Controlado" significa que React controla el valor del input
 * a través del estado (value + onChange). Es el patrón recomendado
 * por React porque el estado siempre es la fuente de verdad.
 */

import { useState } from 'react'

export default function TaskInput({ onAdd }) {
  const [value, setValue] = useState('')

  const handleSubmit = () => {
    if (!value.trim()) return
    onAdd(value)
    setValue('')   // limpiamos el input después de agregar
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit()
  }

  return (
    <div
      className="focus-ring flex items-center gap-2 mb-6"
      style={{
        background:   'var(--surface)',
        border:       '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        padding:      '6px 6px 6px 16px',
        transition:   'border-color 0.2s, box-shadow 0.2s',
      }}
    >
      <input
        type="text"
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Nueva tarea... (Enter para agregar)"
        maxLength={120}
        style={{ fontSize: 15, padding: '8px 0' }}
        aria-label="Nueva tarea"
      />

      <button
        onClick={handleSubmit}
        className="font-head flex items-center gap-1.5 shrink-0 transition-all duration-150 active:scale-95"
        style={{
          background:   'var(--accent)',
          color:        '#fff',
          border:       'none',
          borderRadius: 'var(--radius-sm)',
          padding:      '10px 18px',
          fontSize:     13,
          fontWeight:   600,
          cursor:       'pointer',
        }}
        onMouseEnter={e => e.currentTarget.style.background = 'var(--accent-h)'}
        onMouseLeave={e => e.currentTarget.style.background = 'var(--accent)'}
        aria-label="Agregar tarea"
      >
        {/* Ícono "+" inline SVG — sin dependencias externas */}
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        Agregar
      </button>
    </div>
  )
}
