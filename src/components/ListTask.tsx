import { Task } from "./Task"

type ListTask = {
    listadeTareas: string[]

    borrarTarea:(index: number) => void
}

export const ListTask = ({listadeTareas,borrarTarea}: ListTask) => {
  return (
    <div>
        {listadeTareas.map((task,index) => (

            <Task key={index} task={task} borrarTarea={()=> borrarTarea(index)}></Task>

        ))}
    </div>
  )
}