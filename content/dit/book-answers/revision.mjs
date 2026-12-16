// String IDs reuse proofread body passages. Tuples are separately reviewed excerpts.
const selections = {
 'ict-3': {18:['whiteboard'],19:['projector'],20:['impact'],21:['nonimpact'],22:['multifunction-definition','multifunction-benefit']},
 'ict-4': {
  19:['dvd-capacity',[73,'They are commonly used for video playback and software distribution.']],
  20:['cd'],21:['bluray-capacity','bluray-use'],
  22:[[73,'Magnetic tape storage is a way of storing data on long strips of magnetic material.'],[73,'Magnetic tape is mostly used for backup and archiving large amounts of data.']],
  23:[[81,'cartridge tapes'],[81,'reel tapes']],
  24:['cloud-remote','cloud-save','cloud-capacity','cloud-collaboration']
 },
 'ict-5': {22:['android-choice','android-open','android-freedom','android-google','android-frequent']},
 'ict-7': {
  21:[[161,'peer-to-peer'],[161,'client-server network OS']],
  22:[[131,'Protocols are rules that define how data is transmitted and received over a network. They ensure proper communication between devices.']],
  23:[[161,'DSL, cable, fiber optic, satellite'],[161,'wireless'],[133,'Wi-Fi'],[133,'Mobile Data']],
  25:['www'],
  38:[[144,'VoIP is a service that allows people to make phone calls using the Internet instead of traditional telephone lines. It converts voice into digital signals and sends them over the Internet.']],
  39:[[144,'FTP is a service used to transfer files from one computer to another over the Internet. It is mainly used to upload and download large files.']]
 },
 'python-1': {4:[[[11,12],'A computer cannot understand human language directly, so programmers use programming languages to write commands in a form that the computer can process.']]}
};
export function revisionFor(key,number,bank){
 const ids=selections[key]?.[number];
 if(!ids)return;
 const parts=ids.map(id=>{
  if(Array.isArray(id))return {pages:[id[0]].flat(),text:id[1]};
  const [,pages,,text]=bank.passages.find(item=>item[0]===id);
  return {pages,text};
 });
 const label=key==='ict-7'&&number===23?'Connection types (p. 161) and wireless examples (p. 133)'
  : (key==='ict-7'&&number===21)||(key==='ict-4'&&number===23)?'Key terms from the visible exercise'
  :'Selected textbook excerpts for revision';
 return {label,parts};
}
