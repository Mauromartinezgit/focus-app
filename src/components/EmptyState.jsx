/**
 * components/EmptyState.jsx
 *
 * Estado vacío — se muestra cuando no hay tareas en la vista actual.
 * El mensaje cambia según el filtro activo.
 *
 * Por qué tenerlo separado:
 * - Puede evolucionar (agregar ilustración, CTA, etc.)
 * - El componente padre queda limpio
 */

const MESSAGES = {
  all:     { title: 'Todo despejado',       sub: 'Agrega tu primera tarea arriba.' },
  pending: { title: '¡Todo completado! 🎉', sub: 'No hay tareas pendientes.' },
  done:    { title: 'Sin completadas aún',  sub: 'Completa tus primeras tareas.' },
}

export default function EmptyState({ filter }) {
  const { title, sub } = MESSAGES[filter] ?? MESSAGES.all

  return (
    <div
      className="animate-fade-in"
      style={{ textAlign: 'center', padding: '48px 24px', color: 'var(--muted)' }}
      role="status"
      aria-live="polite"
    >
      {/* Símbolo decorativo — minimalista, sin emoji ruidoso */}
      <div style={{ fontSize: 36, marginBottom: 16, opacity: 0.3, userSelect: 'none' }}>
        ✦
      </div>
      <p className="font-head" style={{ fontSize: 16, fontWeight: 500, marginBottom: 6, color: 'var(--muted)' }}>
        {title}
      </p>
      <p style={{ fontSize: 13, color: 'var(--muted-2)' }}>
        {sub}
      </p>
    </div>
  )
}
