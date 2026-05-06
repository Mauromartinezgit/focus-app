/**
 * components/TaskList.jsx
 *
 * Renderiza la lista de tareas o el empty state.
 *
 * Por qué separar TaskList de TaskItem:
 * - TaskList maneja la lógica de "qué mostrar" (lista vs empty state)
 * - TaskItem maneja "cómo mostrar una tarea individual"
 * - Responsabilidades claras → código más fácil de mantener
 */

import TaskItem   from './TaskItem'
import EmptyState from './EmptyState'

export default function TaskList({ tasks, filter, onToggle, onDelete, onReorder }) {
  if (tasks.length === 0) {
    return <EmptyState filter={filter} />
  }

  // isDragDisabled: el drag & drop solo tiene sentido en vista "all".
  // Si filtramos por pending/done, reordenar cambiaría el orden
  // de una forma confusa al volver a "all". Mejor desactivarlo.
  const isDragDisabled = filter !== 'all'

  return (
    <div
      style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
      role="list"
      aria-label="Lista de tareas"
    >
      {tasks.map((task, index) => (
        <TaskItem
          key={task.id}        // key único — React lo necesita para el reconciliation
          task={task}
          index={index}
          onToggle={onToggle}
          onDelete={onDelete}
          onReorder={onReorder}
          isDragDisabled={isDragDisabled}
        />
      ))}
    </div>
  )
}
