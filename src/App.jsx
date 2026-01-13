import { useState } from "react";
import "./App.css";
import Addtodoinput from "./Components/addtodoinput";
import Header from "./Components/Header";
import Todoitems from "./Components/Todoitems";
import Welcomemessage from "./Components/Welcomemessage";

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
    <center>
      <Header></Header>
      <div class="container text-center">
        <Addtodoinput onnewtodoadded={onnewtodoadded}></Addtodoinput>
        <Welcomemessage todoitems={todoitems}></Welcomemessage>
        <Todoitems
          addtodo={todoitems}
          ondeleteitem={handledeleteitem}
        ></Todoitems>
      </div>
    </center>
  );
}

export default App;
