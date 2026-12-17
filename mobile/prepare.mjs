import {existsSync,readFileSync,writeFileSync,readdirSync,mkdirSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {PNG} from 'pngjs';
const dir=path.dirname(fileURLToPath(import.meta.url));
process.chdir(dir);
const platform=process.argv[2];
if(!['android','ios'].includes(platform))throw Error('Use android or ios.');
const cap=(...args)=>{const x=spawnSync(process.execPath,['node_modules/@capacitor/cli/bin/capacitor',...args],{stdio:'inherit'});if(x.status!==0)throw Error('Capacitor: '+args.join(' '))};
if(!existsSync(platform))cap('add',platform,...(platform==='ios'?['--packagemanager','SPM']:[]));
cap('sync',platform);
const original=PNG.sync.read(readFileSync('../icon-arcana-v13-512.png'));
const color=[247,241,229,255];
// Retain the original brand icon, resizing and centering only. Supply opaque PNGs for store icons.
function draw(out,w,h,side=Math.min(w,h),transparent=false){
 const image=new PNG({width:w,height:h,colorType:transparent?6:2}),offsetX=Math.floor((w-side)/2),offsetY=Math.floor((h-side)/2);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let px=color;if(x>=offsetX&&x<offsetX+side&&y>=offsetY&&y<offsetY+side){const sx=Math.floor((x-offsetX)*original.width/side),sy=Math.floor((y-offsetY)*original.height/side),i=(sy*original.width+sx)*4;px=original.data.subarray(i,i+4);}else if(transparent)px=[0,0,0,0];const k=(y*w+x)*4;image.data.set(px,k);}
 writeFileSync(out,PNG.sync.write(image,{colorType:transparent?6:2}));
}
const replace=(f,from,to)=>{let s=readFileSync(f,'utf8');if(s.includes(to))return;if(!s.includes(from))throw Error('Template changed: '+f);writeFileSync(f,s.replace(from,to));};
if(platform==='android'){
 const res='android/app/src/main/res';
 for(const folder of readdirSync(res).filter(x=>/^mipmap-(mdpi|hdpi|xhdpi|xxhdpi|xxxhdpi)$/.test(x))){
  const scale={mdpi:1,hdpi:1.5,xhdpi:2,xxhdpi:3,xxxhdpi:4}[folder.slice(7)];
  for(const name of ['ic_launcher.png','ic_launcher_round.png'])draw(path.join(res,folder,name),48*scale,48*scale);
  draw(path.join(res,folder,'ic_launcher_foreground.png'),108*scale,108*scale,Math.round(64*scale),true);
 }
 writeFileSync(path.join(res,'values/ic_launcher_background.xml'),'<?xml version="1.0" encoding="utf-8"?><resources><color name="ic_launcher_background">#f7f1e5</color></resources>');
 for(const folder of readdirSync(res).filter(x=>x.startsWith('drawable'))){const file=path.join(res,folder,'splash.png');if(existsSync(file)){const p=PNG.sync.read(readFileSync(file));draw(file,p.width,p.height,Math.round(Math.min(p.width,p.height)*.28));}}
 writeFileSync(path.join(res,'drawable/ic_stat_harmonia.xml'),'<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="24dp" android:height="24dp" android:viewportWidth="24" android:viewportHeight="24"><path android:fillColor="#FFFFFFFF" android:pathData="M4,21L10,15C2,13 3,4 21,3C21,15 15,20 10,17L6,22Z"/></vector>');
 replace('android/app/src/main/AndroidManifest.xml','android:allowBackup="true"','android:allowBackup="false"');
 replace('android/app/build.gradle','versionName "1.0"','versionName "1.0.0"');
} else {
 const base='ios/App/App',assets=path.join(base,'Assets.xcassets');
 const icons=path.join(assets,'AppIcon.appiconset'),icon=JSON.parse(readFileSync(path.join(icons,'Contents.json'),'utf8')).images[0].filename;
 draw(path.join(icons,icon),1024,1024);
 for(const name of readdirSync(path.join(assets,'Splash.imageset')).filter(x=>x.endsWith('.png')))draw(path.join(assets,'Splash.imageset',name),2732,2732,650);
 const privacy='PrivacyInfo.xcprivacy',pbx='ios/App/App.xcodeproj/project.pbxproj';
 writeFileSync(path.join(base,privacy),readFileSync('PrivacyInfo.xcprivacy'));
 let p=readFileSync(pbx,'utf8');
 if(!p.includes(privacy)){
  const ref='AA2400000000000000000001',build='AA2400000000000000000002';
  const anchors=['/* Begin PBXBuildFile section */','/* Begin PBXFileReference section */','504EC3131FED79650016851F /* Info.plist */,','504EC3121FED79650016851F /* LaunchScreen.storyboard in Resources */,'];
  if(anchors.some(a=>!p.includes(a)))throw Error('Unrecognized Xcode template; verify privacy manifest resources.');
  p=p.replace(anchors[0],anchors[0]+'\n\t\t'+build+' /* '+privacy+' in Resources */ = {isa = PBXBuildFile; fileRef = '+ref+' /* '+privacy+' */; };')
   .replace(anchors[1],anchors[1]+'\n\t\t'+ref+' /* '+privacy+' */ = {isa = PBXFileReference; lastKnownFileType = text.plist.xml; path = '+privacy+'; sourceTree = "<group>"; };')
   .replace(anchors[2],anchors[2]+'\n\t\t\t\t'+ref+' /* '+privacy+' */,')
   .replace(anchors[3],anchors[3]+'\n\t\t\t\t'+build+' /* '+privacy+' in Resources */,');
  writeFileSync(pbx,p);
 }
}
console.log('Prepared '+platform+' project. Signing and store submission are separate.');
