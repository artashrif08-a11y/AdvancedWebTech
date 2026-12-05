
import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function SortControls() {

  const { sortOption, setSortOption } =
    useContext(StudentContext);

  return (
    <div className="sort-controls">

      <button onClick={() => setSortOption("default")}>
        Default Order
      </button>

      <button onClick={() => setSortOption("name")}>
        Name (A-Z)
      </button>

      <button onClick={() => setSortOption("gpa")}>
        GPA (High to Low)
      </button>

    </div>
  );
}

export default SortControls;
