import { useState, useReducer } from "react";
import "./App.css";
import Addtodoinput from "./Components/addtodoinput";
import Header from "./Components/Header";
import Todoitems from "./Components/Todoitems";
import Welcomemessage from "./Components/Welcomemessage";
import { TodoItemsContext } from "./store/addtodo-store";

const todoitemsreducer = (currenttodoitems, action) => {
  if (action.type === "ADD_NEW_TODO_ITEM") {
    return [
      ...currenttodoitems,
      {
        todoname: action.payload.todoname,
        deadline: action.payload.deadline,
      },
    ];
  } else if (action.type === "DELETE_TODO_ITEM") {
    return currenttodoitems.filter(
      (item) => item.todoname !== action.payload.todoname
    );
  }
  return currenttodoitems;
};

function App() {
  let initialtodoitems = [];

  const [todoitems, dispatchtodoitems] = useReducer(
    todoitemsreducer,
    initialtodoitems
  );

  const onnewtodoadded = (todoname, deadline) => {
    const newitemaction = {
      type: "ADD_NEW_TODO_ITEM",
      payload: {
        todoname: todoname,
        deadline: deadline,
      },
    };
    dispatchtodoitems(newitemaction);
  };

  const handledeleteitem = (todoname) => {
    const deleteaction = {
      type: "DELETE_TODO_ITEM",
      payload: {
        todoname: todoname,
      },
    };
    dispatchtodoitems(deleteaction);
  };

  return (
    <TodoItemsContext.Provider
      value={{
        todoitems: todoitems,
        onnewtodoadded: onnewtodoadded,
        handledeleteitem: handledeleteitem,
      }}
    >
      <center>
        <Header></Header>
        <div class="container text-center">
          <Addtodoinput></Addtodoinput>
          <Welcomemessage></Welcomemessage>
          <Todoitems></Todoitems>
        </div>
      </center>
    </TodoItemsContext.Provider>
  );
}

export default App;
