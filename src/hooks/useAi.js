import { useContext, useState } from "react";
import { ChatContext } from "../context/ChatContextProvider";

export default function useAi() {
  const { chatDispatch } = useContext(ChatContext);
  const [status, setStatus] = useState(true);
  return [
    status,
    (message) => {
      if (!message || message?.length === 0) return;
      setStatus(false);
      chatDispatch({
        type: "MESSAGE",
        value: { reci: "user", text: message, id: crypto.randomUUID() },
      });
      apifree
        .chat(message)
        .then((data) => {
          setTimeout(() => setStatus(true), 2000);
          chatDispatch({
            type: "MESSAGE",
            value: { reci: "ai", text: data, id: crypto.randomUUID() },
          });
        })
        .catch(() => {
          setStatus(true);
          chatDispatch({
            type: "MESSAGE",
            value: {
              reci: "error",
              text: `Unexpected Error Occured!`,
              id: crypto.randomUUID(),
            },
          });
        });
    },
  ];
}
