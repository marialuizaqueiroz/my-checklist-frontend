import { useState, useEffect } from 'react';
import React from 'react'; // Necessário para tipar eventos
import './App.css'; // Opcional, para estilo

// Definimos como é o formato (a "interface") de uma tarefa
interface Task {
  id: number;
  title: string;
}

// ⬇️ PASSO MAIS IMPORTANTE ⬇️
// Cole aqui a URL do seu backend que funcionou (aquela que você testou com /tasks).
const API_URL = "https://my-checklist-backend.vercel.app"; // SUBSTITUA PELA SUA URL!

function App() {
  // Tipamos os nossos "states"
  const [tasks, setTasks] = useState<Task[]>([]); // Um array de Tasks
  const [newTaskTitle, setNewTaskTitle] = useState<string>(''); // Uma string
  const [feedback, setFeedback] = useState<string>('Carregando tarefas...'); // Uma string

  // Função para BUSCAR tarefas (GET /tasks)
  const fetchTasks = async () => {
    try {
      setFeedback('Carregando...');
      const response = await fetch(`${API_URL}/tasks`);
      // Avisamos ao TypeScript que a resposta será um array de Tasks
      const data: Task[] = await response.json();
      setTasks(data);
      setFeedback('');
    } catch (error) {
      console.error("Erro ao buscar tarefas:", error);
      setFeedback('Erro ao carregar tarefas. Verifique o CORS no backend.');
    }
  };

  // Roda a função fetchTasks uma vez quando a página carrega
  useEffect(() => {
    fetchTasks();
  }, []);

  // Função para ADICIONAR nova tarefa (POST /tasks)
  // Tipamos o evento do formulário
  const handleAddTask = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    try {
      await fetch(`${API_URL}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newTaskTitle }),
      });
      setNewTaskTitle('');
      fetchTasks();
    } catch (error) {
      console.error("Erro ao adicionar tarefa:", error);
      setFeedback('Não foi possível adicionar a tarefa.');
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Minha Lista de Tarefas</h1>
        <form onSubmit={handleAddTask}>
          <input
            type="text"
            value={newTaskTitle}
            // Tipamos o evento do input
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewTaskTitle(e.target.value)}
            placeholder="Adicionar nova tarefa"
          />
          <button type="submit">Adicionar</button>
        </form>
        <p>{feedback}</p>
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>{task.title}</li>
          ))}
        </ul>
      </header>
    </div>
  );
}

export default App;