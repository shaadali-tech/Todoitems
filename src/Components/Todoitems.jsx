import Additems from "./additmes";

const Todoitems = ({ addtodo, ondeleteitem }) => {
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
