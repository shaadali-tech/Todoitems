import { TodoItemsContext } from "../store/addtodo-store";
import styles from "./Welcomemessage.module.css";
import { useContext } from "react";

const Welcomemessage = () => {
  const contextobj = useContext(TodoItemsContext);
  const addtodo = contextobj.todoitems;
  return (
    addtodo.length == 0 && <p className={styles.message}> Enjoy Your Day!</p>
  );
};

export default Welcomemessage;
