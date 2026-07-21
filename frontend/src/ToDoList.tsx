import "./ToDoList.css";
import { useEffect, useState, useRef } from "react";
import axios from "axios";
import { BiSolidTrash } from "react-icons/bi";
import type { ToDoList as ToDoListModel } from "./types";

interface ToDoListProps {
  listId: string;
  handleBackButton: () => void;
}

function ToDoList({ listId, handleBackButton }: ToDoListProps) {
  const labelRef = useRef<HTMLInputElement>(null);
  const [listData, setListData] = useState<ToDoListModel | null>(null);

  useEffect(() => {
    const fetchData = async (): Promise<void> => {
      const response = await axios.get<ToDoListModel>(`/api/lists/${listId}`);
      setListData(response.data);
    };
    fetchData();
  }, [listId]);

  function handleCreateItem(label: string): void {
    const updateData = async (): Promise<void> => {
      if (!listData) return;
      const response = await axios.post<ToDoListModel>(
        `/api/lists/${listData.id}/items/`,
        { label }
      );
      setListData(response.data);
    };
    updateData();
  }

  function handleDeleteItem(id: string): void {
    const updateData = async (): Promise<void> => {
      if (!listData) return;
      const response = await axios.delete<ToDoListModel>(
        `/api/lists/${listData.id}/items/${id}`
      );
      setListData(response.data);
    };
    updateData();
  }

  function handleCheckToggle(itemId: string, newState: boolean): void {
    const updateData = async (): Promise<void> => {
      if (!listData) return;
      const response = await axios.patch<ToDoListModel>(
        `/api/lists/${listData.id}/checked_state`,
        {
          item_id: itemId,
          checked_state: newState,
        }
      );
      setListData(response.data);
    };
    updateData();
  }

  function submitNewItem(): void {
    const value = labelRef.current?.value.trim();
    if (!value) return;
    handleCreateItem(value);
    if (labelRef.current) {
      labelRef.current.value = "";
    }
  }

  if (listData === null) {
    return (
      <div className="ToDoList loading">
        <button className="back" onClick={handleBackButton}>
          Back
        </button>
        Loading to-do list ...
      </div>
    );
  }

  return (
    <div className="ToDoList">
      <button className="back" onClick={handleBackButton}>
        Back
      </button>
      <h1>List: {listData.name}</h1>
      <div className="box">
        <label>
          New Item:&nbsp;
          <input ref={labelRef} type="text" />
        </label>
        <button onClick={submitNewItem}>New</button>
      </div>
      {listData.items.length > 0 ? (
        listData.items.map((item) => {
          return (
            <div
              key={item.id}
              className={item.checked ? "item checked" : "item"}
              onClick={() => handleCheckToggle(item.id, !item.checked)}
            >
              <span>{item.checked ? "✅" : "⬜️"} </span>
              <span className="label">{item.label} </span>
              <span className="flex"></span>
              <span
                className="trash"
                onClick={(evt) => {
                  evt.stopPropagation();
                  handleDeleteItem(item.id);
                }}
              >
                <BiSolidTrash />
              </span>
            </div>
          );
        })
      ) : (
        <div className="box">There are currently no items.</div>
      )}
    </div>
  );
}

export default ToDoList;