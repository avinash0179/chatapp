import { useEffect, useState } from "react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";
import SidebarSkeleton from "./skeletons/SidebarSkeleton";
import { ArrowRight, Search, Users } from "lucide-react";

const Sidebar = () => {
  const { getUsers, users, selectedUser, setSelectedUser, isUsersLoading } = useChatStore();

  const { onlineUsers } = useAuthStore();
  const [showOnlineOnly, setShowOnlineOnly] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  const contactsOnline = new Set(onlineUsers);
  const query = search.trim().toLowerCase();
  const filteredUsers = users.filter((user) =>
    (!showOnlineOnly || contactsOnline.has(user._id)) &&
    user.fullName.toLowerCase().includes(query)
  );
  const onlineCount = users.filter((user) => contactsOnline.has(user._id)).length;

  if (isUsersLoading) return <SidebarSkeleton />;

  return (
    <aside className="flex h-full w-full min-w-0 flex-col bg-base-100 md:border-r md:border-base-300">
      <div className="border-b border-base-300 p-5">
        <div className="flex items-center justify-between gap-2">
          <h1 className="text-xl font-bold">Messages</h1>
          <div className="grid size-9 place-items-center rounded-xl bg-primary/10 text-primary">
            <Users className="size-4" aria-hidden="true" />
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <label className="cursor-pointer flex items-center gap-2">
            <input
              type="checkbox"
              checked={showOnlineOnly}
              onChange={(e) => setShowOnlineOnly(e.target.checked)}
              className="toggle toggle-primary toggle-sm"
            />
            <span className="text-sm">Show online only</span>
          </label>
          <span className="flex items-center gap-1.5 text-xs text-base-content/70">
            <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
            {onlineCount} online
          </span>
        </div>
        <label className="mt-4 flex items-center gap-2 rounded-xl border border-base-content/10 bg-base-200 px-3 focus-within:ring-2 focus-within:ring-primary">
          <Search className="size-4 shrink-0 text-base-content/60" aria-hidden="true" />
          <input
            type="search"
            aria-label="Search contacts"
            placeholder="Search contacts"
            className="h-10 min-w-0 flex-1 bg-transparent text-sm outline-none"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
      </div>

      <div className="flex-1 space-y-1 overflow-y-auto p-2">
        {filteredUsers.map((user) => (
          <button
            key={user._id}
            type="button"
            aria-pressed={selectedUser?._id === user._id}
            onClick={() => setSelectedUser(user)}
            className={`
              flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors
              hover:bg-base-200
              ${selectedUser?._id === user._id ? "bg-primary/15 ring-1 ring-inset ring-primary/30" : ""}
            `}
          >
            <div className="relative shrink-0">
              <img
                src={user.profilePic || "/avatar.png"}
                alt=""
                className="size-11 rounded-full object-cover"
              />
              {contactsOnline.has(user._id) && (
                <span
                  className="absolute bottom-0 right-0 size-3 bg-green-500 
                  rounded-full ring-2 ring-base-100"
                />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="font-medium truncate">{user.fullName}</div>
              <div className="text-xs text-base-content/70">
                {contactsOnline.has(user._id) ? "Online" : "Offline"}
              </div>
            </div>
            <ArrowRight className="size-4 shrink-0 text-base-content/50 md:hidden" aria-hidden="true" />
          </button>
        ))}

        {filteredUsers.length === 0 && (
          <p className="py-4 text-center text-sm text-base-content/70">
            {query ? "No matching contacts" : showOnlineOnly ? "No contacts online" : "No contacts yet"}
          </p>
        )}
      </div>
    </aside>
  );
};
export default Sidebar;
