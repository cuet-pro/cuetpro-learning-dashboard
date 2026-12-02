import { ClipboardList, ArrowUpRight } from 'lucide-react'

/* The Preference Sheet Maker is a separate tool on cuetpro.com. It cannot be
   embedded (the host blocks framing), so this tab is a native hand-off panel
   instead of a blank iframe — same surface, one clear action. */
export function PreferenceSheet() {
  return (
    <div className="pref-native">
      <div className="pref-native-card">
        <span className="pref-native-ico"><ClipboardList size={22} /></span>
        <h3>Build your CSAS preference order</h3>
        <p>
          Rank colleges and programmes in the order you actually want them. The sheet maker
          saves your order and gives you a printable list to keep beside the CSAS portal.
        </p>
        <a
          className="btn btn-primary pref-native-cta"
          href="https://cuetpro.com/preference-sheet/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open Preference Sheet Maker <ArrowUpRight size={15} />
        </a>
        <p className="pref-native-note">
          Opens in a new tab. Your explorer filters stay exactly where you left them.
        </p>
      </div>
    </div>
  )
}
