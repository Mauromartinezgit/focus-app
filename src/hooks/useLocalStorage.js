/**
 * hooks/useLocalStorage.js
 *
 * Hook genérico y reutilizable para sincronizar estado con localStorage.
 *
 * Por qué un hook custom:
 * - Encapsula la lógica de serialización/deserialización
 * - Maneja errores (localStorage puede fallar en Safari privado)
 * - Se puede reutilizar en cualquier proyecto con cualquier clave
 * - El componente no necesita saber cómo funciona el storage
 *
 * Uso:
 *   const [tasks, setTasks] = useLocalStorage('my-tasks', [])
 */

import { useState, useEffect } from 'react'

export function useLocalStorage(key, initialValue) {
  // La función inicializadora solo corre una vez (en el primer render).
  // Esto evita el flash de contenido vacío que ocurriría con useEffect.
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      // localStorage puede fallar en modo privado o si está lleno
      console.warn(`useLocalStorage: error al leer "${key}"`, error)
      return initialValue
    }
  })

  // Sincroniza con localStorage cada vez que el valor cambia
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue))
    } catch (error) {
      console.warn(`useLocalStorage: error al guardar "${key}"`, error)
    }
  }, [key, storedValue])

  return [storedValue, setStoredValue]
}
