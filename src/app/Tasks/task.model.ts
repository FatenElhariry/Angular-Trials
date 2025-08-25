export type TaskStatus = 'Open' | 'In Progress' | 'Done';
export interface Task {
    id: number;
    title: string;
    description: string;
    status: TaskStatus;
}
