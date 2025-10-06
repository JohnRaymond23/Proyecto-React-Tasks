import { useState } from "react";
import { TaskList } from "./TaskList";

export const ToDoApp = () => {
  const [newTask, setNewTask] = useState<string>("");
  const [listaTareas, setTaskList] = useState<string[]>([]);

  const handleAddTask = () => {
    if (newTask.trim() === "") return;
    setTaskList((tareasAnteriores) => [...tareasAnteriores, newTask]);
    setNewTask("");
  };

  const handleBorrarTarea = (index: number) => {
    setTaskList((tareasActuales) =>
      tareasActuales.filter((_, i) => i !== index)
    );
  };

  return (
    <div>
      <h1>Lista de Tareas</h1>
      <div className="flex">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Nueva Tarea"
        />
        <button onClick={handleAddTask}>Agregar Tarea</button>
      </div>
      <TaskList
        listaTareas={listaTareas}
        borrarTarea={handleBorrarTarea}
      ></TaskList>
    </div>
  );
};
