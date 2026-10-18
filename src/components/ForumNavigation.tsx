import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export const forumLinks = [
  { to: "/forum", label: "Discussions" },
  { to: "/forum/patient-stories", label: "Patient experiences" },
  { to: "/forum/faqs", label: "Cataract FAQs" },
] as const;

export function ForumNavigation() {
  return (
    <nav aria-label="Forum sections" className="flex flex-wrap gap-2 border-b border-border pb-5">
      {forumLinks.map((item) => (
        <Button key={item.to} asChild variant="ghost" size="sm">
          <Link to={item.to} activeOptions={{ exact: true }} activeProps={{ className: "bg-secondary text-primary" }}>{item.label}</Link>
        </Button>
      ))}
    </nav>
  );
}