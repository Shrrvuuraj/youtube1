import axios from "axios";
import LogoYT from "./header/LogoYT";
import SearchBar from "./header/SearchBar";
import User from "./header/User";

const Header = ({ setIsSideBarOpen }) => {
  return (
    <header className="flex justify-between items-center m-2 p-2">
      
        <LogoYT setIsSideBarOpen={setIsSideBarOpen} />
      

      <SearchBar />
      <User />
    </header>
  );
};

export default Header;
