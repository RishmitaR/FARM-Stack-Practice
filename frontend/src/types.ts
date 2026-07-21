export interface ListSummary {
  id: string;
  name: string;
  item_count: number;
}

export interface ToDoListItem {
  id: string;
  label: string;
  checked: boolean;
}

export interface ToDoList {
  id: string;
  name: string;
  items: ToDoListItem[];
}