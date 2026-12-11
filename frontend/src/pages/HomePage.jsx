import { useChatStore } from "../store/useChatStore";

import Sidebar from "../components/Sidebar";
import NoChatSelected from "../components/NoChatSelected";
import ChatContainer from "../components/ChatContainer";

const HomePage = () => {
  const { selectedUser } = useChatStore();

  return (
    <main className="h-[100dvh] bg-base-200 bg-[radial-gradient(ellipse_at_top,hsl(215_85%_55%/0.13),transparent_60%)] px-3 pb-3 pt-[4.75rem] sm:px-6 sm:pb-6 sm:pt-[5.5rem]">
      <div className="mx-auto flex h-full max-w-7xl overflow-hidden rounded-2xl border border-base-content/10 bg-base-100 shadow-2xl shadow-black/20 sm:rounded-3xl">
        <div className={`${selectedUser ? "hidden md:flex" : "flex"} w-full shrink-0 md:w-72 lg:w-80`}>
          <Sidebar />
        </div>
        {selectedUser ? <ChatContainer /> : <NoChatSelected />}
      </div>
    </main>
  );
};
export default HomePage;
