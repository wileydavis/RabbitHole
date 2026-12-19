const { app, BrowserWindow, session, systemPreferences, Menu, powerSaveBlocker } = require('electron');
const path=require('node:path'),{pathToFileURL}=require('node:url');
app.setName('Rabbit Hole');
const file=path.join(__dirname,'Rabbit-Hole.html'),address=pathToFileURL(file).href;
let win,awake;
if(!app.requestSingleInstanceLock())app.quit();
else {
app.on('second-instance',()=>{if(win){win.show();win.focus()}});
app.whenReady().then(()=>{
 const sess=session.defaultSession;
 const local=w=>!!w&&w===win?.webContents&&w.getURL()===address;
 sess.setPermissionCheckHandler((w,p)=>local(w)&&['media','speaker-selection','audioCapture'].includes(p));
 sess.setPermissionRequestHandler(async(w,p,answer,details)=>{
  if(!local(w)){answer(false);return}
  if(p==='speaker-selection'){answer(true);return}
  if((p!=='media'&&p!=='audioCapture')||details.mediaTypes?.includes('video')){answer(false);return}
  try{answer(await systemPreferences.askForMediaAccess('microphone'))}catch{answer(false)}
 });
 sess.on('will-download',(event,item)=>{
  if(!/^(blob:|data:)/.test(item.getURL()))event.preventDefault();
 });
 Menu.setApplicationMenu(Menu.buildFromTemplate([
  {label:'Rabbit Hole',submenu:[{role:'about'},{type:'separator'},{role:'hide'},{role:'hideOthers'},{type:'separator'},{role:'quit'}]},
  {label:'Edit',submenu:[{role:'undo'},{role:'redo'},{type:'separator'},{role:'cut'},{role:'copy'},{role:'paste'},{role:'selectAll'}]},
  {label:'View',submenu:[{role:'resetZoom'},{role:'zoomIn'},{role:'zoomOut'},{type:'separator'},{role:'togglefullscreen'}]},
  {label:'Window',submenu:[{role:'minimize'},{role:'zoom'},{role:'front'}]}
 ]));
 win=new BrowserWindow({title:'Rabbit Hole',width:1340,height:895,minWidth:880,minHeight:680,backgroundColor:'#14161e',webPreferences:{
  nodeIntegration:false,contextIsolation:true,sandbox:true,backgroundThrottling:false,webSecurity:true,spellcheck:false
 }});
 win.webContents.setWindowOpenHandler(()=>({action:'deny'}));
 win.webContents.on('will-navigate',e=>e.preventDefault());
 win.webContents.on('will-attach-webview',e=>e.preventDefault());
 win.loadFile(file);
 awake=powerSaveBlocker.start('prevent-app-suspension');
 win.on('closed',()=>{if(awake!==undefined)powerSaveBlocker.stop(awake);win=null;app.quit()});
});
}
