/**
 * components/StatCard.jsx
 *
 * Muestra una métrica simple: label + valor.
 * Recibe todo por props — no tiene estado propio (componente "dumb").
 *
 * Por qué separarlo:
 * - Si necesitamos 4 métricas, reutilizamos este componente 4 veces
 * - Si cambia el diseño de las cards, lo cambiamos en un solo lugar
 */

export default function StatCard({ label, value, color = 'var(--text)' }) {
  return (
    <div
      className="transition-colors duration-200"
      style={{
        background:   'var(--surface)',
        border:       '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        padding:      '16px',
      }}
      onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-2)'}
      onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
    >
      <p style={{
        fontSize:      11,
        color:         'var(--muted)',
        textTransform: 'uppercase',
        letterSpacing: '0.8px',
        fontWeight:    500,
        marginBottom:  8,
      }}>
        {label}
      </p>
      <p className="font-head" style={{
        fontSize:      28,
        fontWeight:    600,
        letterSpacing: '-1px',
        lineHeight:    1,
        color,
      }}>
        {value}
      </p>
    </div>
  )
}
