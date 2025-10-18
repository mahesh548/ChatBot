import MicNoneIcon from "@mui/icons-material/MicNone";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import useAi from "../hooks/useAi";
import { useContext, useEffect, useRef } from "react";
import { ChatContext } from "../context/ChatContextProvider";

export default function InputBar() {
  const askAi = useAi();
  const inputRef = useRef();
  const send = () => {
    askAi(inputRef.current.value);
    inputRef.current.value = "";
  };
  return (
    <div className="fixed bottom-[20px] w-[100%]">
      <div className="m-auto w-[90%] max-w-[700px] grid msgInCont p-3 px-4 bg-base-100 rounded-[40px] gap-[12px] shadow-s">
        <input
          type="text"
          placeholder="Type here"
          className="input input-ghost w-full h-full focus:outline-none focus:ring-0 text-primary"
          ref={inputRef}
        />
        <button className="btn btn-circle btn-ghost">
          <MicNoneIcon />
        </button>
        <button className="btn btn-circle btn-primary" onClick={send}>
          <SendRoundedIcon />
        </button>
      </div>
    </div>
  );
}
