

import axios from "axios";
import LogoYT from "./header/LogoYT";
import SearchBar from "./header/SearchBar";
import User from "./header/User";

const Header = () => {
  return (
    <header className="flex justify-between m-2 p-2">
      <LogoYT />

      <SearchBar />
      <User />
    </header>
  );
};

export default Header;
