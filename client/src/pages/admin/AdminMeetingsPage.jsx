import { useEffect, useState } from "react";
import { Calendar, Clock, CheckCircle2, Video, Phone, Sparkles } from "lucide-react";
import api from "../../lib/api";
import { useToast } from "../../context/ToastContext";
import { AdminHeroHeader, AdminMetricStrip, AdminEmptyState, AdminAnimatedCard } from "../../components/admin/AdminUiKit";

export function AdminMeetingsPage() {
  const { toast } = useToast();
  const [meetings, setMeetings] = useState([]);

  async function loadMeetings() {
    try {
      const { data } = await api.get("/api/admin/meetings");
      setMeetings(data.data || []);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load meetings");
    }
  }

  useEffect(() => {
    loadMeetings();
  }, []);

  async function updateMeeting(id, patch) {
    try {
      await api.patch(`/api/admin/meetings/${id}`, patch);
      toast.success("Meeting updated");
      loadMeetings();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update meeting");
    }
  }

  const metrics = [
    { label: "Total Bookings", value: meetings.length, sub: "All consultation calls", icon: Calendar, tone: "blue" },
    { label: "Pending Review", value: meetings.filter((m) => m.status === "PENDING").length, sub: "Needs time confirmation", icon: Clock, tone: "orange" },
    { label: "Confirmed Calls", value: meetings.filter((m) => m.status === "CONFIRMED").length, sub: "Ready for walkthrough", icon: Video, tone: "indigo" },
    { label: "Completed", value: meetings.filter((m) => m.status === "COMPLETED").length, sub: "Consultations finished", icon: CheckCircle2, tone: "emerald" }
  ];

  return (
    <div className="space-y-6">
      <AdminHeroHeader
        eyebrow="Scheduling Desk"
        title="Consultation & Meeting Requests"
        subtitle="Confirm preferred client time slots, attach Google Meet or Zoom URLs, and track consultation completion."
        icon={Calendar}
        badge={`${meetings.length} Scheduled`}
      />

      <AdminMetricStrip items={metrics} />

      <div className="space-y-3">
        {meetings.length === 0 ? (
          <AdminEmptyState
            icon={Calendar}
            title="No Consultations Scheduled Yet"
            description="When clients reserve a 20-minute strategy call on /contact, they appear here with date, slot, and topic details."
          />
        ) : (
          meetings.map((m, idx) => (
            <AdminAnimatedCard
              key={m.id}
              delay={idx * 0.03}
              tone={m.status === "COMPLETED" ? "emerald" : m.status === "CONFIRMED" ? "indigo" : "orange"}
            >
              <div className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display font-bold text-base">{m.name}</span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold orbitex-pill-accent">
                      <Sparkles className="w-3 h-3" />
                      {m.meetingType}
                    </span>
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    Topic: <strong>{m.topic}</strong> · {m.scheduledDate} at {m.timeSlot}
                  </div>
                  <div className="text-xs text-[var(--text-muted)] inline-flex items-center gap-1.5">
                    <Phone className="w-3 h-3" />
                    <span>
                      {m.company ? `${m.company} · ` : ""}{m.phone} {m.email ? `· ${m.email}` : ""}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <input
                    key={`link-${m.id}-${m.meetingLink || ""}`}
                    defaultValue={m.meetingLink || ""}
                    placeholder="Paste Google Meet / Zoom link"
                    onBlur={(e) => {
                      if (e.target.value !== (m.meetingLink || "")) {
                        updateMeeting(m.id, { meetingLink: e.target.value });
                      }
                    }}
                    className="px-3 py-2 rounded-xl orbitex-input text-xs w-60"
                  />
                  <select
                    value={m.status}
                    onChange={(e) => updateMeeting(m.id, { status: e.target.value })}
                    className="px-3 py-2 rounded-xl orbitex-input text-xs font-semibold"
                  >
                    <option value="PENDING">PENDING</option>
                    <option value="CONFIRMED">CONFIRMED</option>
                    <option value="COMPLETED">COMPLETED</option>
                    <option value="CANCELLED">CANCELLED</option>
                  </select>
                </div>
              </div>
            </AdminAnimatedCard>
          ))
        )}
      </div>
    </div>
  );
}
