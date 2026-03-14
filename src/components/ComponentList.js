import React from "react";

function ComponentList({ components, setSelected }) {
  return (
    <div className="componentPanel">

      <h3>Components List</h3>

      {components.map((item) => (
        <div
          key={item.id}
          onClick={() => setSelected(item)}
          className="component"
        >
          {item.name}
        </div>
      ))}

    </div>
  );
}

export default ComponentList;