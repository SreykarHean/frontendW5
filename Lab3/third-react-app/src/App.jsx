import React from "react";

export const PostImage = ({ url }) => {
  if (!url) {
    return <div className="img-wrapper" style={{ background: "gray" }}></div>;
  }
  return <img src={url} alt="Post" className="img-wrapper" />;
};
