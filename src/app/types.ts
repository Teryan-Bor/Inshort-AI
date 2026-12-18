export interface Task {
  task: string;
  owner: string | null;
  deadline: string | null;
}

export type AssistantMessageProps = 
  {status: "loading"}
  | {status: "error"; message: string; onRetry: () => void}
  | {status: "success"; summary: string; tasks: Task[]}

export type Message =
  | { id: string; role: "user"; text: string }
  | { id: string; role: "assitant"; text: string; tasks: Task[] };

export type sendStatus = "idle" | "success" | "empty" | "loading";