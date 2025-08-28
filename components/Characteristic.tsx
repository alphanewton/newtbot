"use client";

import { REMOVE_CHARACTERISTIC } from "@/graphql/mutations/mutations";
import { ChatbotCharacteristic } from "@/types/type";
import { useMutation } from "@apollo/client/react";
import { OctagonX } from "lucide-react";
import React from "react";
import { toast } from "sonner";

function Characteristic({
  characteristic,
}: {
  characteristic: ChatbotCharacteristic;
}) {
  const [removeCharacteristic] = useMutation(REMOVE_CHARACTERISTIC, {
    refetchQueries: ["GetChatbotById"], // Refetch the query to update the UI
  });
  const handleCharcteristic = async () => {
    try {
      await removeCharacteristic({
        variables: { characteristicId: characteristic.id },
      });
    } catch (error) {
      console.error("Error removing characteristic:", error);
    }
  };
  return (
    <li
      className="relative p-10 bg-white border rounded-md"
      key={characteristic.id}
    >
      {characteristic.content}
      <OctagonX
        className="w-6 h-6 text-white fill-red-500 absolute top-1 right-1 cursor-pointer hover:opacity-50"
        onClick={() => {
          const promise = handleCharcteristic();
          toast.promise(promise, {
            loading: "Removing characteristic...",
            success: "Characteristic removed!",
            error: "Error removing characteristic",
          });
        }}
      />
    </li>
  );
}

export default Characteristic;
