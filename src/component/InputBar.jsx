import MicNoneIcon from "@mui/icons-material/MicNone";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import useAi from "../hooks/useAi";
import { useState } from "react";

export default function InputBar() {
  const [status, askAi] = useAi();
  const [text, setText] = useState("");
  const send = () => {
    if (!status || !text) return;
    askAi(text);
    setText("");
  };
  return (
    <div className="fixed bottom-[20px] w-[100%]">
      <div className="m-auto w-[90%] max-w-[700px] grid msgInCont p-3 px-4 bg-base-100 rounded-[40px] gap-[12px] shadow-s">
        <input
          type="text"
          placeholder="Type here"
          className="input input-ghost w-full h-full focus:outline-none focus:ring-0 text-primary"
          value={text}
          onInput={(e) => setText(e.target.value)}
        />
        <button className="btn btn-circle btn-ghost">
          <MicNoneIcon />
        </button>
        <button
          className={`btn btn-circle btn-primary ${
            !text.length || !status ? "btn-disabled" : ""
          }`}
          onClick={send}
        >
          <SendRoundedIcon />
        </button>
      </div>
    </div>
  );
}
