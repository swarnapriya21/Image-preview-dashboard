import React from "react";

function DiagramViewer({ image, selected }) {

  return (
    <div className="diagramViewer">

      {image && (
        <img src={image} alt="diagram" className="diagramImage"/>
      )}

      {selected && (
        <div
          className="marker"
          style={{
            left: selected.x,
            top: selected.y,
            backgroundColor: selected.color
          }}
        >
        </div>
      )}

    </div>
  );
}

export default DiagramViewer;