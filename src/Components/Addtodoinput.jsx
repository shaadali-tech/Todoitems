import { useState } from "react";

const Addtodoinput = ({ onnewtodoadded }) => {
  const [todoname, settodoname] = useState();
  const [deadline, setdeadline] = useState();

  const handlenamechange = (event) => {
    settodoname(event.target.value);
  };

  const handledatechange = (event) => {
    setdeadline(event.target.value);
  };

  const handleaddclick = () => {
    onnewtodoadded(todoname, deadline);
    settodoname("");
    setdeadline("");
  };

  return (
    <div class="row shaadrow">
      <div class="col-4">
        <input type="text" placeholder="Add todo" onChange={handlenamechange} />
      </div>
      <div class="col-4">
        <input type="date" onChange={handledatechange} />
      </div>
      <div class="col-2">
        <button type="button" class="btn btn-success" onClick={handleaddclick}>
          Add
        </button>
      </div>
    </div>
  );
};

export default Addtodoinput;
