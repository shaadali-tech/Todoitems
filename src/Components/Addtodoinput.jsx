import { useContext, useRef } from "react";
import { TodoItemsContext } from "../store/addtodo-store";

const Addtodoinput = () => {
  const contextobj = useContext(TodoItemsContext);
  const onnewtodoadded = contextobj.onnewtodoadded;
  const todonameelement = useRef(0);
  const deadlineelement = useRef(0);

  const handleaddclick = (event) => {
    event.preventDefault();
    const todoname = todonameelement.current.value;
    const deadline = deadlineelement.current.value;
    todonameelement.current.value = "";
    deadlineelement.current.value = "";
    onnewtodoadded(todoname, deadline);
  };

  return (
    <form class="row shaadrow" onSubmit={handleaddclick}>
      <div class="col-4">
        <input type="text" placeholder="Add todo" ref={todonameelement} />
      </div>
      <div class="col-4">
        <input type="date" ref={deadlineelement} />
      </div>
      <div class="col-2">
        <button type="submit" class="btn btn-success">
          Add
        </button>
      </div>
    </form>
  );
};

export default Addtodoinput;
