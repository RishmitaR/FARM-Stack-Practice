import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import ListToDoLists from "./ListToDoLists";
import ToDoList from "./ToDoList";
import type { ListSummary } from "./types";

function App() {
  const [listSummaries, setListSummaries] = useState<ListSummary[] | null>(null);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  useEffect(() => {
    reloadData().catch(console.error);
  }, []);

  async function reloadData(): Promise<void> {
    const response = await axios.get<ListSummary[]>("/api/lists");
    setListSummaries(response.data);
  }

  function handleNewToDoList(newName: string): void {
    const updateData = async (): Promise<void> => {
      const newListData = {
        name: newName,
      };
      await axios.post("/api/lists", newListData);
      reloadData().catch(console.error);
    };
    updateData();
  }

  function handleDeleteToDoList(id: string): void {
    const updateData = async (): Promise<void> => {
      await axios.delete(`/api/lists/${id}`);
      reloadData().catch(console.error);
    };
    updateData();
  }

  function handleSelectList(id: string): void {
    console.log("Selecting item", id);
    setSelectedItem(id);
  }

  function backToList(): void {
    setSelectedItem(null);
    reloadData().catch(console.error);
  }

  if (selectedItem === null) {
    return (
      <div className="App">
        <ListToDoLists
          listSummaries={listSummaries}
          handleSelectList={handleSelectList}
          handleNewToDoList={handleNewToDoList}
          handleDeleteToDoList={handleDeleteToDoList}
        />
      </div>
    );
  } else {
    return (
      <div className="App">
        <ToDoList listId={selectedItem} handleBackButton={backToList} />
      </div>
    );
  }
}

export default App;