import { Tarea } from "./Tarea.ts";

export function listarActivas(tareas: Tarea[]): Tarea[] {
  return tareas.filter(t => t.estado !== 3);
}

export function buscarPorTitulo(tareas: Tarea[], texto: string): Tarea[] {
  const palabra = texto.toLowerCase();
  return tareas.filter(t => t.titulo.toLowerCase().includes(palabra));
}

export function ordenarPorDificultad(tareas: Tarea[]): Tarea[] {
  return [...tareas].sort((a, b) => a.dificultad - b.dificultad);
}

export function ordenarPorVencimiento(tareas: Tarea[]): Tarea[] {
  return [...tareas].sort((a, b) => {
    if (!a.vencimiento) return 1;
    if (!b.vencimiento) return -1;
    return new Date(a.vencimiento).getTime() - new Date(b.vencimiento).getTime();
  });
}

export function obtenerEstadisticas(tareas: Tarea[]) {
  const total = tareas.length;

  const pendientes = tareas.filter(t => t.estado === 0).length;
  const curso = tareas.filter(t => t.estado === 1).length;
  const terminadas = tareas.filter(t => t.estado === 2).length;
  const canceladas = tareas.filter(t => t.estado === 3).length;

  const promedioDificultad =
    total === 0 ? 0 : tareas.reduce((acc, t) => acc + t.dificultad, 0) / total;

  return {
    total,
    pendientes,
    curso,
    terminadas,
    canceladas,
    promedioDificultad
  };
}
