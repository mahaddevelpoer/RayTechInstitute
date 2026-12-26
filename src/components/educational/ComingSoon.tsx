export function ComingSoon({item, compact=false}: {item:string; compact?:boolean}) {
  return <span className={compact ? "rt-pending rt-pending-inline" : "rt-pending"}>
    <span><strong>Coming soon</strong> {item}</span>
    <a href="/blogs/#study-updates">Stay updated <span aria-hidden="true">→</span></a>
  </span>;
}

// Editorial coverage flags for the current partial textbook batches.
// Remove a flag when the rest of the book has been checked and released.
export function partialBook(grade:string,subject:string) {
  return (grade === "11th-class" && ["english","physics","mathematics"].includes(subject)) ||
    (grade === "dit-semester-2" && subject === "dit-mathematics");
}
