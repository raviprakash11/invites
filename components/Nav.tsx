const links: [string, string][] = [['hero', 'Home'], ['bless', 'Blessings'], ['couple', 'Couple'], ['date', 'Date'], ['story', 'Story'], ['funcs', 'Functions'], ['venue', 'Venue'], ['gallery', 'Gallery'], ['fam', 'Families']]

export default function Nav() {
  return <nav className="glass">{links.map(([id, t]) => <a key={id} href={`#${id}`}>{t}</a>)}</nav>
}
