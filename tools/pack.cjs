const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const extensions={'.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.mp3':'audio/mpeg','.m4a':'audio/mp4','.wav':'audio/wav','.ogg':'audio/ogg','.ttf':'font/ttf'};
const config=require(path.join(root,'config.js'));
const assets=[...(config.audio?[config.audio]:[]),'assets/fonts/PlayfairDisplay.ttf','assets/fonts/PlayfairDisplay-Italic.ttf','assets/fonts/Montserrat.ttf','assets/fonts/Urdu.ttf'];
const map={};for(const file of assets){map[file]='data:'+extensions[path.extname(file).toLowerCase()]+';base64,'+fs.readFileSync(path.join(root,file)).toString('base64')}
// "Our Story" photos are inlined too, so the packed file still works offline.
const packed={...config,story:(config.story||[]).map(s=>({...s,src:'data:'+extensions[path.extname(s.src).toLowerCase()]+';base64,'+fs.readFileSync(path.join(root,s.src)).toString('base64')}))};
const configSource=(config.story||[]).length?`(function(root){root.WeddingConfig=${JSON.stringify(packed)};})(globalThis);`:fs.readFileSync(path.join(root,'config.js'),'utf8');
let html=fs.readFileSync(path.join(root,'index.html'),'utf8');
html=html.replace('<script src="config.js"></script>',()=>'<script>window.BUNDLED_ASSETS='+JSON.stringify(map)+';</script>\n<script>'+configSource+'</script>');
html=html.replace('<script src="renderer.js"></script>',()=>'<script>'+fs.readFileSync(path.join(root,'renderer.js'),'utf8')+'</script>');
// calendar.ics is served next to index.html for "Add to calendar" (Apple / Outlook) on the live site.
const {icsFile}=require(path.join(root,'renderer.js'));
if(!config.invite)fs.writeFileSync(path.join(root,'calendar.ics'),icsFile(config));
config.events.forEach((e,i)=>{if(e.start&&(!config.invite||config.invite===e.id))fs.writeFileSync(path.join(root,`calendar-${e.id}.ics`),icsFile(config,[i]))});
console.log(config.invite?`Created: calendar-${config.invite}.ics`:'Created: calendar.ics and one calendar-<event>.ics per event');
const target=process.argv[2]?path.resolve(process.argv[2]):path.join(root,'Wedding_Card.html');fs.writeFileSync(target,html);console.log('Created:',target);
// Single-event invitations: <id>.html for the website and Wedding_Card_<Name>.html to send as a file.
const variant=(page,id)=>page.replace('<script src="renderer.js"></script>',()=>`<script>window.INVITE_VARIANT=${JSON.stringify(id)};</script>\n<script src="renderer.js"></script>`).replace(/(<script>\/\* Builds the interactive invitation)/,()=>`<script>window.INVITE_VARIANT=${JSON.stringify(id)};</script>\n<script>/* Builds the interactive invitation`);
const source=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(const id of config.singleInvites||[]){
  const ev=config.events.find(e=>e.id===id);if(!ev){console.warn('Unknown event in singleInvites:',id);continue}
  const name=config.en.events[config.events.indexOf(ev)].name;
  fs.writeFileSync(path.join(root,`${id}.html`),variant(source,id));
  fs.writeFileSync(path.join(root,`Wedding_Card_${name}.html`),variant(html,id));
  console.log(`Created: ${id}.html and Wedding_Card_${name}.html`);
}
