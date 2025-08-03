import React from "react";
import Item from "./Item";

const List = ({ listItems, removeItem }) => {
  return (
    <div className="flex flex-col gap-3 p-5 rounded-lg min-w-lg justify-between bg-gray-100">
      {listItems.map((item, index) => (
        <Item
          key={item + index}
          item={item}
          removeItem={removeItem}
          index={index}
        />
      ))}
      {listItems.length === 0 && (
        <span className="p-2 bg-amber-100 rounded pb-3">No List items added</span>
      )}
    </div>
  );
};

export default List;
