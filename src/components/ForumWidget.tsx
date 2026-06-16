import { useState } from "react";
import { useRouterState, Link } from "@tanstack/react-router";
import { MessageSquareText, X } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { scopeFromPath } from "@/lib/forum-scope";
import { ForumThreadView } from "./ForumThreadView";

export function ForumWidget() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Hide widget on admin and auth pages
  if (pathname.startsWith("/admin") || pathname.startsWith("/auth") || pathname.startsWith("/forum")) {
    return null;
  }

  const scope = scopeFromPath(pathname);

  return (
    <>
      <Button
        type="button"
        onClick={() => setOpen(true)}
        size="lg"
        className="fixed bottom-5 right-5 z-40 h-12 gap-2 rounded-full shadow-[var(--shadow-elevated)] sm:bottom-6 sm:right-6"
      >
        <MessageSquareText className="h-5 w-5" />
        <span className="hidden sm:inline">Patient Forum</span>
      </Button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-lg">
          <SheetHeader className="border-b border-border bg-card px-5 py-4">
            <div className="flex items-center justify-between">
              <div>
                <SheetTitle className="flex items-center gap-2 text-base"><MessageSquareText className="h-4 w-4 text-primary" />Patient Forum</SheetTitle>
                <SheetDescription className="text-xs">Discuss IOLs, prices & experiences. Anonymous & private.</SheetDescription>
              </div>
              <button onClick={() => setOpen(false)} className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground" aria-label="Close"><X className="h-4 w-4" /></button>
            </div>
          </SheetHeader>
          <div className="flex-1 overflow-y-auto px-5 py-4">
            <ForumThreadView scope={scope} compact />
            <div className="mt-6 border-t border-border pt-4 text-center">
              <Link to="/forum" onClick={() => setOpen(false)} className="text-sm font-medium text-primary hover:underline">Browse all discussions →</Link>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
