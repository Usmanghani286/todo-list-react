import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import AddToList from "./components/AddToList";
import List from "./components/List";

function App() {
  const [listItems, setListItems] = useState([]);
  const [newItem, setNewItem] = useState("");

  const handleAddToList = () => {
    setListItems([...listItems, newItem]);
    setNewItem("");
  };

  const removeItem = (index) => {
    const newList = listItems.filter((item, i) => i !== index);

    setListItems(newList);
  };

  return (
    <div className="flex flex-col gap-5 items-center justify-center w-full h-screen bg-gray-50 p-6">
      <div className="flex flex-col bg-black border-blue-950 rounded-3xl border-4 w-180 h-180 justify-center items-center">
      <h1 className="flex text-amber-100 text-5xl font-bold pb-14 w-130 h-20 justify-center items-center  ">To Do List</h1>
      <List listItems={listItems} removeItem={removeItem} />
      <AddToList
        newItem={newItem}
        setNewItem={setNewItem}
        handleAddToList={handleAddToList}
      />
      </div>
    </div>
  );
}

export default App;
