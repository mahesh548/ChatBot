import { useContext } from "react";
import { ChatContext } from "../context/ChatContextProvider";

export default function useAi() {
  const { chatDispatch } = useContext(ChatContext);
  return (message) => {
    if (!message || message?.length === 0) return;
    chatDispatch({
      type: "MESSAGE",
      value: { reci: "user", text: message, id: crypto.randomUUID() },
    });
  };
}
