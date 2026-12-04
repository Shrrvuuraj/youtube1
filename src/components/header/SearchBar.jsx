import { Search } from "lucide-react";
import { useEffect} from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSearch } from "../../redux/features/searchSlice";


const SearchBar = () => {
  const search=useSelector(state=>state.search)
  // useEffect(()=>{console.log(search)},[search])
  const dispatch=useDispatch()
  return (
    <div className="flex gap-5 ">
      <div className="flex w-3xl h-7">
        <input
          type="text"
          className="flex-1 border rounded-l-4xl w-full h-full"
          onChange={(e) => {dispatch(setSearch(e.target.value))
            
          }}
        />
        <button onClick={() => call(search)}>
          <Search className="  border rounded-r-4xl bg-transparent w-14  h-full " />
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
