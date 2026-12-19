interface Task {
  task: string;
  owner: string | null;
  deadline: string | null;
}

export type AssistantMessageProps = Extract<Message, {role: "assistant"}>;

export type Message =
  | { id: string; role: "user"; text: string; tasks: null }
  | { id: string; role: "assistant"; status: assistantStatus; text: string; tasks: Task[] | null};

export type sendStatus = "idle" | "success" | "empty" | "loading" | "error";

export type assistantStatus = "idle" | "success" | "loading" | "error";
