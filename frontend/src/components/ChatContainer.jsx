import { useChatStore } from "../store/useChatStore";
import { useEffect, useRef } from "react";

import ChatHeader from "./ChatHeader";
import MessageInput from "./MessageInput";
import MessageSkeleton from "./skeletons/MessageSkeleton";
import { useAuthStore } from "../store/useAuthStore";
import { formatMessageTime } from "../lib/utils";

const ChatContainer = () => {
  const {
    messages,
    getMessages,
    isMessagesLoading,
    selectedUser,
    subscribeToMessages,
    unsubscribeFromMessages,
  } = useChatStore();
  const { authUser } = useAuthStore();
  const messageEndRef = useRef(null);

  useEffect(() => {
    getMessages(selectedUser._id);

    subscribeToMessages();

    return () => unsubscribeFromMessages();
  }, [selectedUser._id, getMessages, subscribeToMessages, unsubscribeFromMessages]);

  useEffect(() => {
    if (messageEndRef.current && messages) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  if (isMessagesLoading) {
    return (
      <section className="flex min-w-0 flex-1 flex-col overflow-hidden bg-base-200/45" aria-busy="true">
        <ChatHeader />
        <MessageSkeleton />
        <MessageInput />
      </section>
    );
  }

  return (
    <section className="flex min-w-0 flex-1 flex-col overflow-hidden bg-base-200/45">
      <ChatHeader />

      <div className="flex-1 space-y-4 overflow-y-auto px-3 py-5 sm:px-6">
        {messages.length === 0 && (
          <p className="pt-8 text-center text-sm text-base-content/70">No messages yet. Say hello!</p>
        )}
        {messages.map((message) => (
          <div
            key={message._id}
            className={`chat ${message.senderId === authUser._id ? "chat-end" : "chat-start"}`}
          >
            <div className=" chat-image avatar">
              <div className="size-8 rounded-full border border-base-300 sm:size-9">
                <img
                  src={
                    message.senderId === authUser._id
                      ? authUser.profilePic || "/avatar.png"
                      : selectedUser.profilePic || "/avatar.png"
                  }
                  alt=""
                />
              </div>
            </div>
            <div className="chat-header mb-1">
              <time className="ml-1 text-xs text-base-content/70">
                {formatMessageTime(message.createdAt)}
              </time>
            </div>
            <div className={`chat-bubble flex flex-col gap-2 rounded-2xl [overflow-wrap:anywhere] ${
              message.senderId === authUser._id ? "chat-bubble-primary" : "bg-base-300 text-base-content"
            }`}>
              {message.image && (
                <img
                  src={message.image}
                  alt="Attachment"
                  className="max-h-64 max-w-full rounded-lg object-contain sm:max-w-[240px]"
                />
              )}
              {message.text && <p>{message.text}</p>}
            </div>
          </div>
        ))}
        <div ref={messageEndRef} aria-hidden="true" />
      </div>

      <MessageInput />
    </section>
  );
};
export default ChatContainer;
