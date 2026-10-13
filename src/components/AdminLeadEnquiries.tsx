import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { listAdminEnquiries } from "@/lib/lead-admin.functions";

export function AdminLeadEnquiries() {
  const listEnquiries = useServerFn(listAdminEnquiries);
  const { data = [], isPending, error } = useQuery({ queryKey: ["admin-lead-enquiries"], queryFn: () => listEnquiries() });
  return <section className="mt-10 border-t border-border pt-8">
    <h2 className="text-2xl font-semibold">Patient enquiries</h2>
    {isPending ? <p className="mt-4 text-muted-foreground">Loading enquiries…</p> : error ? <p role="alert" className="mt-4 text-destructive">Could not load enquiries.</p> : data.length === 0 ? <p className="mt-4 text-muted-foreground">No enquiries yet.</p> : <ul className="mt-4 space-y-3">
      {data.map(enquiry => <li key={enquiry.id} className="rounded-lg border border-border bg-card p-5">
        <div className="flex flex-wrap justify-between gap-2"><h3 className="font-semibold">{enquiry.name}</h3><time className="text-xs text-muted-foreground">{new Date(enquiry.created_at).toLocaleString("en-IN")}</time></div>
        <p className="mt-2 text-sm">Mobile: {enquiry.mobile}{enquiry.age !== null ? ` · Age: ${enquiry.age}` : ""}{enquiry.city !== "Not provided" ? ` · ${enquiry.city}` : ""}</p>
        <p className="mt-1 text-xs text-muted-foreground">{enquiry.topic} · {enquiry.source_path}</p>
        {enquiry.message && <p className="mt-3 whitespace-pre-wrap break-words text-sm">{enquiry.message}</p>}
      </li>)}
    </ul>}
  </section>;
}