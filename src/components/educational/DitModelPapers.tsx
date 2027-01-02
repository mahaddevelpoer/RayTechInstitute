import styles from './DitModelPapers.module.css';

const papers = [
  ['dit-ict', 'ict', 'ICT'],
  ['ms-office', 'ms-office', 'MS Office'],
  ['computer-networking', 'computer-networks', 'Computer Networks'],
  ['dit-operating-systems', 'operating-system', 'Operating System'],
  ['dit-python', 'programming', 'Introduction to Programming'],
] as const;

export function DitModelPapers({subject}: {subject?: string}) {
  const list = papers.filter(([id]) => !subject || id === subject ||
    (subject === 'dit-computer-science' && (id === 'computer-networking' || id === 'ms-office')));
  if (!list.length) return null;
  return <section id="model-papers" className={styles.panel} aria-label="DIT Part I model papers">
    <h2>DIT Part I model papers</h2>
    <p>Open the original paper or revise with diagrams added by RayTech.</p>
    {list.map(([id, slug, name]) => (
      <div key={id} className={styles.row}>
        <strong>{name}</strong>
        <div className={styles.links}>
          {(['original', 'visual'] as const).map(version => (
            <a key={version} href={'/documents/dit/model-papers/'+slug+'-'+version+'.pdf'}
               aria-label={name+' '+version+' model paper PDF'} target="_blank" rel="noopener">
              {version === 'original' ? 'Original PDF' : 'Visual PDF'}
            </a>
          ))}
        </div>
      </div>
    ))}
    {list.some(([id])=>id==='ms-office') && <small>Personal phone number removed from both MS Office PDFs.</small>}
  </section>;
}
