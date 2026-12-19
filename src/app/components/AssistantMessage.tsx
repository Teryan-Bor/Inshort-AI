import type { AssistantMessageProps } from "../types";

const baseStyles = `max-w-[75%] leading-6 w-max max-h-full h-max wrap-break-word self-start`;

const AssistantMessage = (props: AssistantMessageProps) => {
  if (props.status === "idle") return null;

  if (props.status === "loading") {
    return <div className={baseStyles}>Ищу резюме и задачи...</div>;
  }

  if (props.status === "error") {
    return (
      <div className={baseStyles}>
        <p>Ошибка, попробуйте снова</p>
      </div>
    );
  }

  const { text, tasks } = props;

  return (
    <div className={`${baseStyles} flex flex-col gap-1.5`}>
      <div className="flex flex-col gap-1">
        <h3 className="text-3xl">Резюме встречи</h3>
        <p>{text}</p>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-2xl">Задачи</h3>
        {tasks === null || tasks.length === 0 ? (
          <p className="font-semibold">На встрече задач не обсуждалось</p>
        ) : (
          <ul className="list-disc ml-5">
            {tasks.map((item, index) => (
              <li key={index} className="">
                {item.owner ? `${item.owner} - ` : ""}
                {item.task}
                {item.deadline ? `, до ${item.deadline}` : ""}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default AssistantMessage;
