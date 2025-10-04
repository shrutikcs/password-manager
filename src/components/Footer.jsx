import React from "react";

const Footer = () => {
  return (
    <div className=" bg-black text-gray-300 py-0 flex fixed bottom-0 w-full">
        <div className="mx-2">

      <span className="text-violet-500">&lt;</span>
      <span className="text-gray-200">Pass</span>
      <span className="text-violet-500">OP/&gt;</span>
        </div>
      Created with
      <lord-icon
        className="mx-1"
        src="https://cdn.lordicon.com/ewmfucya.json"
        trigger="hover"
        style={{ width: 24 }}
      ></lord-icon>
      by @shrutikcs
    </div>
  );
};

export default Footer;
