import { useEffect, useState } from "react";
import ChatMessage from "./ChatMessage";
import { useDispatch, useSelector } from "react-redux";
import { addMessage } from "../utils/chatSlice";
import { generateRandomName } from "../utils/helper";
import { makeRandomMessages } from "../utils/helper";
const LiveChat = () => {
  const [LiveMessage, setLiveMessage] = useState("");
  const dispatch = useDispatch();
  const ChatMessages = useSelector((store) => store.chat.messages);
  useEffect(() => {
    const i = setInterval(() => {
      console.log("API Polling");
      dispatch(
        addMessage({
          name: generateRandomName(),
          message: makeRandomMessages(20),
        })
      );
    }, 1500);
    return () => clearInterval(i);
  }, []);
  return (
    <div className="flex flex-col w-full max-h-[600px]">
      <div className="p-2 bg-slate-100 overflow-y-scroll rounded-lg border border-black w-full h-[400px] sm:h-[450px] md:h-[500px] lg:h-[550px] flex flex-col-reverse">
        <div className="space-y-2">
          {/* Disclaimer:dont use indexes as keys */}
          {ChatMessages.map((c, i) => (
            <ChatMessage key={i} name={c.name} message={c.message} />
          ))}
        </div>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          dispatch(
            addMessage({
              name: "Thanmai Palla",
              message: LiveMessage,
            })
          );
          setLiveMessage("");
        }}
        className="flex flex-col sm:flex-row items-center border border-black mt-2 p-2 rounded-md gap-2"
      >
        <input
          placeholder="Type Something...."
          type="text"
          className="flex-1 px-2 py-1 border border-gray-400 rounded-md w-full sm:w-auto"
          value={LiveMessage}
          onChange={(e) => {
            setLiveMessage(e.target.value);
          }}
        />
        <button className="px-4 py-1 bg-green-100 border border-green-300 rounded-md hover:bg-green-200 transition">
          Send
        </button>
      </form>
    </div>
  );
};

export default LiveChat;
