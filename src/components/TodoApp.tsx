
import { useState } from "react";
import { ListTask } from "./ListTask";
export const TodoApp = () => {

    const [newTask, setNewTask] = useState<string>('');
    const [listTask, setListTask] = useState<string[]>([]);

    const handleAddTask = () => {

        if(newTask.trim() === '') return;
        setListTask( tareasAnteriores =>[...tareasAnteriores, newTask]);
        setNewTask('');

    }

    const handleBorrarTarea = (index: number) => {
        setListTask(tareas => tareas.filter((_,i) => i !== index));

    }

  return (
    <div>
        <h1>Bienvenidos a listas con TS</h1>
        <div>
            <input
             type="text"
             value={newTask}
             onChange={(e)=> setNewTask(e.target.value)}
             placeholder="Nueva tarea"
            />
            <button onClick={handleAddTask}>Agregar tarea</button>
        </div>
        <ListTask listadeTareas={listTask} borrarTarea={handleBorrarTarea}></ListTask>
    </div>
  )
}