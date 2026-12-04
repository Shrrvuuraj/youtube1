
import { TextAlignJustify } from "lucide-react";
import { SiYoutube } from "@icons-pack/react-simple-icons";

const LogoYT = ({setIsSideBarOpen}) => {
  return (
    <div className="flex gap-2">
        <button className="mr-2" onClick={() => setIsSideBarOpen((prev) => !prev)}><TextAlignJustify /></button>
        <SiYoutube color="red" />
        <p className=" font-medium">Youtube</p>
      </div>
  )
}

export default LogoYT;
