export default function Loader({ hide }) {
  return (
    <div id="loader" style={{ opacity: hide ? 0 : 1 }}>
      <svg viewBox="0 0 100 100"><path d="M50 4 62 30 90 20 80 48 96 62 68 66 66 96 50 76 34 96 32 66 4 62 20 48 10 20 38 30Z" /></svg>
      <p className="small" style={{ marginTop: 14 }}>Preparing your invitation…</p>
    </div>
  )
}
