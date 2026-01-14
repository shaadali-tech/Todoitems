import { useContext } from "react";
import Additems from "./additmes";
import { TodoItemsContext } from "../store/addtodo-store";

const Todoitems = ({ ondeleteitem }) => {
  const contextobj = useContext(TodoItemsContext);
  const addtodo = contextobj.todoitems;
  return (
    <>
      {addtodo.map((item) => (
        <Additems
          itemname={item.todoname}
          dateitem={item.deadline}
          ondeleteitem={ondeleteitem}
        ></Additems>
      ))}
    </>
  );
};

export default Todoitems;
