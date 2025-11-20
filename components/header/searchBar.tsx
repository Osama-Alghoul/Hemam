import { Input } from "../ui/input";
import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="bg-gray-100 flex gap-4 items-center rounded-sm px-2">
      <Search />
      <Input  className="border-none focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none" placeholder="بحث..."/>
    </div>
  );
}
