import React from "react";
import ImagePreview from "./image-preview-dependecies";
import sample3 from "@/assets/sample-3.jpeg";

const Demoimages = () => {
  return (
    <>
      <ImagePreview
        src={sample3}
        width={400}
        height={400}
      />
    </>
  );
};

export default Demoimages;
