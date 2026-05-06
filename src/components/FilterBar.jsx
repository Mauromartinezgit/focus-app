/**
 * components/FilterBar.jsx
 *
 * Barra de filtros: Todas / Pendientes / Completadas
 *
 * Patrón "controlled component": el estado del filtro activo
 * vive en el padre (App). Este componente solo lo muestra
 * y notifica cambios. Nunca maneja su propio estado de filtro.
 *
 * Por qué en el padre: el padre necesita el filtro para
 * filtrar las tareas. Si viviera aquí, el padre no lo sabría.
 */

const FILTERS = [
  { key: 'all',     label: 'Todas'       },
  { key: 'pending', label: 'Pendientes'  },
  { key: 'done',    label: 'Completadas' },
]

export default function FilterBar({ current, onChange }) {
  return (
    <div className="flex gap-1.5 mb-5" role="tablist" aria-label="Filtrar tareas">
      {FILTERS.map(({ key, label }) => {
        const isActive = current === key
        return (
          <button
            key={key}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(key)}
            className="transition-all duration-150"
            style={{
              background:   isActive ? 'var(--accent-dim)' : 'none',
              border:       `1px solid ${isActive ? 'var(--accent)' : 'var(--border)'}`,
              borderRadius: 20,
              padding:      '6px 14px',
              fontSize:     12,
              fontFamily:   'var(--font-body)',
              fontWeight:   500,
              color:        isActive ? 'var(--accent)' : 'var(--muted)',
              cursor:       'pointer',
            }}
            onMouseEnter={e => {
              if (!isActive) {
                e.currentTarget.style.borderColor = 'var(--border-2)'
                e.currentTarget.style.color = 'var(--text)'
              }
            }}
            onMouseLeave={e => {
              if (!isActive) {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.color = 'var(--muted)'
              }
            }}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
