
type Task = {
    task: string;
    borrarTarea: () =>void;
}

export const Task = ({task, borrarTarea}: Task) => {
  return (
    <div>
        <span>{task}</span>
        <button onClick={borrarTarea}>Borrar</button>

    </div>
  )
}