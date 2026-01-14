import { useState } from "react";
import "./App.css";
import Addtodoinput from "./Components/addtodoinput";
import Header from "./Components/Header";
import Todoitems from "./Components/Todoitems";
import Welcomemessage from "./Components/Welcomemessage";
import { TodoItemsContext } from "./store/addtodo-store";

function App() {
  let initialtodoitems = [];

  const [todoitems, setTodoitems] = useState(initialtodoitems);

  const onnewtodoadded = (todoname, deadline) => {
    setTodoitems([...todoitems, { todoname: todoname, deadline: deadline }]);
  };

  const handledeleteitem = (todoname) => {
    const newtodoitems = todoitems.filter((item) => item.todoname !== todoname);
    setTodoitems(newtodoitems);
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
