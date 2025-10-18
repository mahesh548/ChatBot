import { createContext, useReducer } from "react";

export const ChatContext = createContext();

function chatReducer(state, action) {
  switch (action.type) {
    case "MESSAGE":
      return { ...state, msg: [...state.msg, action.value] };

    default:
      return state;
  }
}
const initialState = {
  msg: [],
};
export default function ChatContextProvider({ children }) {
  const [chatState, chatDispatch] = useReducer(chatReducer, initialState);

  return (
    <ChatContext.Provider value={{ chatState, chatDispatch }}>
      {children}
    </ChatContext.Provider>
  );
}
