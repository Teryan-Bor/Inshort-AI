interface Task {
  task: string; 
  owner: string | null;
  deadline: string | null
};

interface SummaryResult {
  summary: string;
  tasks: Task[];
}

type AssistantMessageProps = 
  {status: "loading"}
  | {status: "error"; message: string; onRetry: () => void}
  | {status: "success"; data: SummaryResult}

const baseStyles = `max-w-[75%] leading-6 w-max max-h-full h-max wrap-break-word self-start`

const AssistantMessage = (props: AssistantMessageProps) => {
  if(props.status === "loading") {
    return <div className={baseStyles}>Ищу резюме и задачи...</div>
  }

  if(props.status === "error") {
    return (
      <div className={baseStyles}>
        <p>{props.message}</p>
        <button className="rounded-2xl bg-blue-900 text-white w-max p-2.5 transition ease-linear delay-300 hover:bg-blue-800 " onClick={props.onRetry}>Повторить</button>
      </div>
    )
  }

  const { summary, tasks } = props.data;

  return (
    <div className={baseStyles}>
      <h3 className="text-lg">Резюме встречи</h3>
      <p>{summary}</p>

      <h3 className="tex-lg">Задачи</h3>
      {tasks.length === 0 ? (
        <p className="font-semibold">На встрече задач не обсуждалось</p>
      ) : (
        <ul>
          {tasks.map((item, index) => (
            <li key={index} className="">
              {item.owner ? `${item.owner} - ` : "" }
              {item.task}
              {item.deadline ? `, до ${item.deadline}` : ""}
            </li>
          ))}
        </ul>
      )
      }
    </div>
  );
};

export default AssistantMessage;
