import Image from "next/image";
import Home from "./components/Home";
import Notesinput from "./components/notesinput";

export default function page() {
  return (
    <div className="h-screen w-screen bg-amber-100">
      <Notesinput />
    </div>
  );
}
