import { MessageSquare } from "lucide-react";

export default function NoChatSelected() {
  return (
    <section className="hidden flex-1 place-items-center bg-base-200/50 bg-[radial-gradient(circle_at_center,hsl(215_85%_55%/0.1),transparent_55%)] p-8 text-center md:grid">
      <div>
        <div className="mx-auto mb-7 grid size-20 place-items-center rounded-3xl border border-primary/25 bg-primary/10 text-primary shadow-lg shadow-primary/10">
          <MessageSquare className="size-8" aria-hidden="true" />
        </div>
        <h2 className="text-2xl font-bold tracking-tight lg:text-3xl">Start a conversation</h2>
        <p className="mt-2 text-sm text-base-content/70">Choose a contact to start chatting.</p>
      </div>
    </section>
  );
}
