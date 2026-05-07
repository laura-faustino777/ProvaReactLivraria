import logoDark from "./logo-dark.svg";
import logoLight from "./logo-light.svg";

export function Welcome() {
  return (
    <main  className=" p-6">
      <div className=" bg-fuchsia-600 rounded-xl text-white shadow-lg font-sans">
      <h1 >Painel do aluno</h1>
      <h1>Acompanhe suas tarefas, materiais e progresso da semana.</h1>
      </div>

      <div className="text-end ">
      <button className="rounded-xl bg-fuchsia-400 text-white shadow-lg border-solid">
        <h1>Nova tarefa</h1>
      </button>
      </div>

      <div className="box-border bg-fuchsia-500 rounded-xl  ">
      <h1>Tarefas</h1>
      </div>

      <div className="box-border bg-fuchsia-500 rounded-xl ">
      <h1>Concluidas</h1>
      </div>

      <div className="box-border bg-fuchsia-500 rounded-xl ">
      <h1>Pendentes</h1>
      </div>
      


      
    </main>

)}

