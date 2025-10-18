import InputBar from "./component/InputBar";
import MsgScreen from "./component/MsgScreen";
import ChatContextProvider from "./context/ChatContextProvider";

export default function App() {
  return (
    <ChatContextProvider>
      <div className="bg-base-300 w-screen h-screen text-primary">
        <MsgScreen />
        <InputBar />
      </div>
    </ChatContextProvider>
  );
}
