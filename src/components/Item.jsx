import React from "react";

const Item = ({ item, removeItem, index }) => {
  return (
    <div className="flex items-center bg-blue-200 p-2 rounded gap-2 justify-between">
      <div className="rounded-full bg-black size-2">
      <div className="text-lg pl-8">{item}</div>
      </div>
      <button className="cursor-pointer " onClick={() => removeItem(index)}>
        X
      </button>
    </div>
  );
};

export default Item;
