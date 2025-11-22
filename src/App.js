import { useState } from "react";
import { useTasks } from "./TaskContext";
import ListaDeTarefas from "./ListaDeTarefas";

export default function App() {
  const [texto, setTexto] = useState("");
  const { tasks, setTasks, setFilter, filter } = useTasks();

  function adicionar() {
    if (texto.trim() === "") return;

    const nova = {
      id: Date.now(),
      text: texto,
      completed: false,
    };

    setTasks([nova, ...tasks]);
    setTexto("");
  }

  return (
    <div style={{ maxWidth: 400, margin: "auto", padding: 20 }}>
      <h1>Gerenciador de Tarefas</h1>

      <input
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Digite a tarefa..."
      />
      <button onClick={adicionar}>Adicionar</button>

      <div style={{ marginTop: 10 }}>
        <button onClick={() => setFilter("all")}>
          Todas
        </button>
        <button onClick={() => setFilter("completed")}>
          Concluídas
        </button>
        <button onClick={() => setFilter("pending")}>
          Pendentes
        </button>
      </div>

      <ListaDeTarefas />
    </div>
  );
}