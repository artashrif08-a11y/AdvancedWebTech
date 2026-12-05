
import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function SearchBar() {

  const { searchQuery, setSearchQuery } =
    useContext(StudentContext);

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search by student name or major..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
