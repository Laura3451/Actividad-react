import { TrashIcon, PencilIcon } from '@heroicons/react/24/solid';
import { useState } from 'react';

export default function TodoItem({ tarea, toggleCompleted, eliminarTarea, editarTarea }) {
  const [editando, setEditando] = useState(false);
  const [nuevoTexto, setNuevoTexto] = useState(tarea.text);

  const guardarEdicion = () => {
    if (nuevoTexto.trim()) {
      editarTarea(tarea.id, nuevoTexto.trim());
      setEditando(false);
    }
  };

  const cancelarEdicion = () => {
    setNuevoTexto(tarea.text);
    setEditando(false);
  };

  return (
    <div className="flex items-center justify-between border-b border-gray-300 p-3 shadow-sm rounded">
      {editando ? (
        <div className="flex flex-1 items-center gap-2 mr-4">
          <input
            className="flex-1 p-1 border border-gray-400 rounded"
            value={nuevoTexto}
            onChange={(e) => setNuevoTexto(e.target.value)}
            autoFocus
            onKeyDown={(e) => {
              if (e.key === 'Escape') cancelarEdicion();
            }}
          />
          <button
            onClick={guardarEdicion}
            className="bg-blue-300 hover:bg-blue-400 text-white px-3 py-1 rounded transition"
          >
            Guardar
          </button>
          <button
            onClick={cancelarEdicion}
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-3 py-1 rounded transition"
          >
            Cancelar
          </button>
        </div>
      ) : (
        <span className={`flex-1 ${tarea.completed ? 'line-through text-gray-400' : ''}`}>
          {tarea.text}
        </span>
      )}

      {!editando && (
        <div className="flex items-center gap-3">
          <input
            className="w-5 h-5"
            type="checkbox"
            checked={tarea.completed}
            onChange={() => toggleCompleted(tarea.id)}
            title="Marcar como completada"
          />
          <button
            onClick={() => setEditando(true)}
            title="Editar tarea"
            className="text-gray-500 hover:text-blue-600 transition-colors duration-200"
            aria-label="Editar tarea"
          >
            <PencilIcon className="w-5 h-5" />
          </button>
          <button
            onClick={() => eliminarTarea(tarea.id)}
            title="Eliminar tarea"
            className="text-gray-500 hover:text-red-600 transition-colors duration-200"
            aria-label="Eliminar tarea"
          >
            <TrashIcon className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
