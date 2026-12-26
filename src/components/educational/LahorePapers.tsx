export function LahorePapers(){
 return <section className="revision-papers" aria-label="2026 Lahore papers">
  <h3>BISE Lahore · 11th Computer Science &amp; Entrepreneurship · 2026</h3>
  <p>English medium. UrduPoint provides typed papers and suggested answers. These are third-party copies, not official board answer keys.</p>
  <div>{['i','ii'].map((group,i)=><a key={group} target="_blank" rel="noopener noreferrer"
    href={`https://www.urdupoint.com/education/past-paper/lahore-board-11th-class-computer-science-and-entrepreneurship-past-paper-2026-group-${group}/${20049+i}.html`}>Open Group {group.toUpperCase()} ↗</a>)}</div>
 </section>
}
