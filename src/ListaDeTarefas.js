import { useTasks } from "./TaskContext";
import Tarefa from "./Tarefa";

export default function ListaDeTarefas() {
  const { tasks, filter, setTasks } = useTasks();

  function toggle(id) {
    const novaLista = tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    setTasks(novaLista);
  }

  const filtradas = tasks.filter(t => {
    if (filter === "completed") return t.completed;
    if (filter === "pending") return !t.completed;
    return true;
  });

  return (
    <ul>
      {filtradas.length === 0 && <p>Nenhuma tarefa encontrada.</p>}
      {filtradas.map(task => (
        <Tarefa key={task.id} task={task} onToggle={toggle} />
      ))}
    </ul>
  );
}