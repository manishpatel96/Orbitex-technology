import { useEffect, useState } from "react";
import api from "../../lib/api";
import { useToast } from "../../context/ToastContext";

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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Consultation & Meeting Requests</h1>
        <p className="text-xs text-[var(--text-secondary)]">Confirm dates, assign meeting links, and update statuses.</p>
      </div>

      <div className="space-y-3">
        {meetings.length === 0 ? (
          <div className="p-8 rounded-2xl orbitex-card text-center text-xs text-[var(--text-muted)]">No consultations scheduled yet.</div>
        ) : (
          meetings.map((m) => (
            <div key={m.id} className="p-5 rounded-2xl orbitex-card flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display font-bold text-base">{m.name}</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold orbitex-pill-accent">
                    {m.meetingType}
                  </span>
                </div>
                <div className="text-xs text-[var(--text-secondary)]">
                  Topic: <strong>{m.topic}</strong> · {m.scheduledDate} at {m.timeSlot}
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  {m.company ? `${m.company} · ` : ""}{m.phone} {m.email ? `· ${m.email}` : ""}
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
                  className="px-3 py-1.5 rounded-lg bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs w-56"
                />
                <select
                  value={m.status}
                  onChange={(e) => updateMeeting(m.id, { status: e.target.value })}
                  className="px-3 py-1.5 rounded-lg bg-[var(--bg-page)] border border-[var(--border-subtle)] text-xs font-semibold"
                >
                  <option value="PENDING">PENDING</option>
                  <option value="CONFIRMED">CONFIRMED</option>
                  <option value="COMPLETED">COMPLETED</option>
                  <option value="CANCELLED">CANCELLED</option>
                </select>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
