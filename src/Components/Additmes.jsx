import { TodoItemsContext } from "../store/addtodo-store";
import { useContext } from "react";
const Additems = ({ itemname, dateitem }) => {
  const contextobj = useContext(TodoItemsContext);
  const handledeleteitem = contextobj.handledeleteitem;
  const deletebutton = () => {
    handledeleteitem(itemname);
  };

  return (
    <div class="row shaadrow">
      <div class="col-4">{itemname}</div>
      <div class="col-4">{dateitem}</div>
      <div class="col-2">
        <button type="button" class="btn btn-danger" onClick={deletebutton}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default Additems;
