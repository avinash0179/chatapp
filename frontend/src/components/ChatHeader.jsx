import { ArrowLeft, X } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";

const ChatHeader = () => {
  const { selectedUser, setSelectedUser } = useChatStore();
  const { onlineUsers } = useAuthStore();

  return (
    <header className="shrink-0 border-b border-base-300 bg-base-100 px-3 py-3 sm:px-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            className="btn btn-circle btn-ghost btn-sm md:hidden"
            aria-label="Back to contacts"
            onClick={() => setSelectedUser(null)}
          >
            <ArrowLeft className="size-5" />
          </button>
          {/* Avatar */}
          <div className="avatar">
            <div className="size-10 rounded-full relative">
              <img src={selectedUser.profilePic || "/avatar.png"} alt={selectedUser.fullName} />
            </div>
          </div>

          {/* User info */}
          <div className="min-w-0">
            <h2 className="truncate font-semibold">{selectedUser.fullName}</h2>
            <p className="text-sm text-base-content/70">
              {onlineUsers.includes(selectedUser._id) ? "Online" : "Offline"}
            </p>
          </div>
        </div>

        {/* Close button */}
        <button
          type="button"
          className="btn btn-circle btn-ghost btn-sm hidden md:inline-flex"
          aria-label="Close conversation"
          onClick={() => setSelectedUser(null)}
        >
          <X className="size-5" />
        </button>
      </div>
    </header>
  );
};
export default ChatHeader;
