import React from "react";

const AddToList = ({ newItem, setNewItem, handleAddToList }) => {
  return (
    <div className="flex items-center gap-2 min-w-lg bg-white rounded-xl pl-2">
      <input
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
        type="text"
        className="w-full p-2 border-4 border-amber-50 rounded-md"
      />
      <button
        onClick={() => handleAddToList()}
        className=" border-2  bg-blue-950 font-extrabold  text-white rounded-md aspect-square w-15"
      >
        +
      </button>
    </div>
  );
};

export default AddToList;
