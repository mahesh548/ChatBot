import { useContext } from "react";
import { ChatContext } from "../context/ChatContextProvider";

export default function MsgScreen() {
  const { chatState } = useContext(ChatContext);
  return (
    <div className="m-auto w-[90%] max-w-[700px]">
      {chatState.msg.map(({ reci, text, id }) => {
        return (
          <div
            className={`chat chat-${reci === "user" ? "end" : "start"} `}
            key={id}
          >
            <div className="chat-bubble bg-base-100">{text}</div>
          </div>
        );
      })}
    </div>
  );
}
