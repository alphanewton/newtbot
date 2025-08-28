import Avatar from "@/components/Avatar";
import React from "react";

function Loading() {
  return (
    <div className="mx-auto p-10">
      <Avatar seed="Newtbot" className="animate-spin" />
    </div>
  );
}

export default Loading;
