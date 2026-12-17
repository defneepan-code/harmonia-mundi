import {Capacitor} from '@capacitor/core';
import {Browser} from '@capacitor/browser';
import {LocalNotifications} from '@capacitor/local-notifications';
import {Filesystem,Directory,Encoding} from '@capacitor/filesystem';
import {Share} from '@capacitor/share';
if(Capacitor.isNativePlatform()){
 const isHarmonia=id=>Number.isInteger(id)&&id>=240000&&id<240200;
 async function cancel(){
  const old=(await LocalNotifications.getPending()).notifications.filter(n=>isHarmonia(n.id));
  if(old.length)await LocalNotifications.cancel({notifications:old.map(n=>({id:n.id}))});
 }
 async function schedule(rows){
  if(!Array.isArray(rows)||rows.length>56||rows.some(n=>!isHarmonia(n.id)||!Number.isFinite(Date.parse(n.at))||Date.parse(n.at)<=Date.now()||!['home','daily','calendar'].includes(n.page)))throw Error('Geçersiz bildirim planı.');
  let perm=await LocalNotifications.checkPermissions();
  if(perm.display!=='granted')perm=await LocalNotifications.requestPermissions();
  if(perm.display!=='granted')throw Error('Bildirim izni verilmedi. Cihaz ayarlarından değiştirebilirsin.');
  await cancel();
  const result=await LocalNotifications.schedule({notifications:rows.map(n=>({id:n.id,title:n.title,body:n.body,schedule:{at:new Date(n.at)},extra:{page:n.page}}))});
  return result.notifications.length;
 }
 async function shareFile(name,data,mime){
  if(!/^[A-Za-z0-9_.-]{1,120}$/.test(name)||!['application/json','text/calendar'].includes(mime)||typeof data!=='string')throw Error('Dosya geçersiz.');
  const saved=await Filesystem.writeFile({path:name,data,directory:Directory.Cache,encoding:Encoding.UTF8});
  await Share.share({title:'Harmonia Mundi',files:[saved.uri],dialogTitle:'Dosyayı kaydet veya paylaş'});
 }
 const external=href=>Browser.open({url:href});
 window.HarmoniaNative=Object.freeze({isNative:true,schedule,cancel,shareFile,shareLink:url=>Share.share({title:'Harmonia Mundi Flower Essences',url}),onNotification:cb=>LocalNotifications.addListener('localNotificationActionPerformed',e=>cb(e.notification.extra?.page))});
 document.addEventListener('click',e=>{
  const a=e.target.closest?.('a[href]');if(!a||a.hasAttribute('download'))return;
  const url=new URL(a.href,window.location.href);
  if(url.origin===window.location.origin||url.protocol!=='https:')return;
  e.preventDefault();external(url.href).catch(()=>alert('Dış bağlantı açılamadı.'));
 },true);
}
