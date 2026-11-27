export type Lang = 'ar' | 'en';
export type Status = 'sent' | 'received' | 'progress' | 'fixed';
export type Urgency = 'low' | 'medium' | 'dangerous';
export type Bilingual = { ar: string; en: string };
export type User = { id: string; name: string; contact: string; role: 'citizen' | 'municipality' | 'guest'; wilaya: string; commune: string; notifications: boolean };
export type Report = { id: string; title: Bilingual; description: Bilingual; category: string; wilaya: string; commune: string; lat: number; lng: number; photo: string; afterPhoto?: string; urgency: Urgency; status: Status; created: string; authorId: string; author: string; confirmations: string[]; baseConfirmations: number; comments: { id: string; author: string; text: string; date: string }[]; timeline: { status: Status; date: string }[] };
export type Notice = { id: string; userId: string; reportId: string; status: Status; date: string; read: boolean };
export type Ticket = { id: string; userId: string; type: string; email: string; message: string; date: string };
export type CivicState = { reports: Report[]; users: User[]; currentUserId: string | null; notices: Notice[]; tickets: Ticket[]; lang: Lang };
const names = ["Alger", "Oran", "Constantine", "Annaba", "Blida", "Setif", "Tlemcen", "Bejaia", "Tizi Ouzou", "Batna", "Biskra", "Djelfa", "Sidi Bel Abbes", "Skikda", "Mascara", "Mostaganem", "El Oued", "Tebessa", "Guelma", "Saida", "Bordj Bou Arreridj", "Boumerdes", "Chlef", "El Tarf", "Jijel", "Relizane", "Ain Defla", "Mila", "Ain Temouchent", "Ghardaia", "Ouargla", "El Bayadh", "Laghouat", "Tiaret", "Tindouf", "Bechar", "Adrar", "Tamanrasset", "Illizi", "Khenchela", "Souk Ahras", "Tipaza", "M'Sila", "Oum El Bouaghi", "El M'Ghair", "El Meniaa", "Timimoun", "Bordj Badji Mokhtar", "Djanet", "In Salah", "In Guezzam", "Ouled Djellal", "Beni Abbes", "Ain Salah", "Ain Guezzam", "El Oued extension", "Touggourt", "Djanet extension", ...Array.from({length: 11}, (_, i) => `Wilaya ${i + 59}`)];
const arabic = ['الجزائر','وهران','قسنطينة','عنابة','البليدة','سطيف','تلمسان','بجاية','تيزي وزو','باتنة','بسكرة','الجلفة','سيدي بلعباس','سكيكدة','معسكر','مستغانم','الوادي','تبسة','قالمة','سعيدة','برج بوعريريج','بومرداس','الشلف','الطارف','جيجل','غليزان','عين الدفلى','ميلة','عين تموشنت','غرداية','ورقلة','البيض','الأغواط','تيارت','تندوف','بشار','أدرار','تمنراست','إليزي','خنشلة','سوق أهراس','تيبازة','المسيلة','أم البواقي','المغير','المنيعة','تيميمون','برج باجي مختار','جانت','إن صالح','إن قزام','أولاد جلال','بني عباس','عين صالح','عين قزام','امتداد الوادي','تقرت','امتداد جانت', ...Array.from({length:11},(_,i)=>`ولاية ${i+59}`)];
export const wilayas = names.map((name,i)=>({id: String(i+1).padStart(2,'0'), en:name, ar:arabic[i]}));
export const communes: Record<string, Bilingual[]> = {
 '01':[{ar:'الجزائر الوسطى',en:'Alger Centre'},{ar:'باب الوادي',en:'Bab El Oued'},{ar:'حسين داي',en:'Hussein Dey'},{ar:'القبة',en:'Kouba'},{ar:'بئر مراد رايس',en:'Bir Mourad Rais'},{ar:'الشراقة',en:'Cheraga'}],
 '02':[{ar:'وهران',en:'Oran'},{ar:'بئر الجير',en:'Bir El Djir'},{ar:'السانية',en:'Es Senia'}],
 '03':[{ar:'قسنطينة',en:'Constantine'},{ar:'الخروب',en:'El Khroub'}],
 '04':[{ar:'عنابة',en:'Annaba'},{ar:'البوني',en:'El Bouni'}],
 '05':[{ar:'البليدة',en:'Blida'},{ar:'بوفاريك',en:'Boufarik'}],
 '06':[{ar:'سطيف',en:'Setif'},{ar:'العلمة',en:'El Eulma'}],
 '07':[{ar:'تلمسان',en:'Tlemcen'},{ar:'منصورة',en:'Mansourah'}],
 '08':[{ar:'بجاية',en:'Bejaia'},{ar:'أقبو',en:'Akbou'}],
 '09':[{ar:'تيزي وزو',en:'Tizi Ouzou'},{ar:'عزازقة',en:'Azazga'}],
 '42':[{ar:'تيبازة',en:'Tipaza'},{ar:'شرشال',en:'Cherchell'}],
};
export const communeOptions = (id: string) => communes[id] || [{ar: wilayas.find(w=>w.id===id)?.ar || '',en: wilayas.find(w=>w.id===id)?.en || ''}];
export const communeLabel = (value: string, lang: Lang) => Object.values(communes).flat().find(c=>c.en===value)?.[lang] || wilayas.find(w=>w.en===value)?.[lang] || value;
export const categories: {id:string;ar:string;en:string; icon:string}[] = [
 {id:'pothole',ar:'حفرة في الطريق',en:'Pothole',icon:'◉'}, {id:'road',ar:'طريق متضرر',en:'Broken road',icon:'↝'}, {id:'light',ar:'إنارة معطلة',en:'Street light',icon:'☀'}, {id:'garbage',ar:'نفايات',en:'Garbage',icon:'♲'}, {id:'sign',ar:'إشارة مكسورة',en:'Broken sign',icon:'⚑'}, {id:'water',ar:'تسرب مياه',en:'Water leak',icon:'◈'}, {id:'sidewalk',ar:'رصيف متضرر',en:'Broken sidewalk',icon:'▦'}, {id:'bench',ar:'مقعد مكسور',en:'Broken bench',icon:'▤'}, {id:'drain',ar:'بالوعة مسدودة',en:'Blocked drain',icon:'⊞'}, {id:'other',ar:'مشكل عمومي آخر',en:'Other public problem',icon:'!'}
];
export const statusLabels: Record<Status,Bilingual> = {sent:{ar:'تم الإرسال',en:'Sent'},received:{ar:'تم الاستلام',en:'Received'},progress:{ar:'قيد الإصلاح',en:'In progress'},fixed:{ar:'تم الإصلاح',en:'Fixed'}};
export const urgencyLabels: Record<Urgency,Bilingual> = {low:{ar:'منخفضة',en:'Low'},medium:{ar:'متوسطة',en:'Medium'},dangerous:{ar:'خطيرة',en:'Dangerous'}};
export const noticeLabels: Record<Status,Bilingual> = {sent:{ar:'تم إرسال بلاغك',en:'Your report was sent'},received:{ar:'تم استلام بلاغك',en:'Your municipality received your report'},progress:{ar:'بلاغك قيد الإصلاح',en:'Your report is being repaired'},fixed:{ar:'تم إصلاح بلاغك',en:'Your report has been fixed'}};
export const photoUrls = ['https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=80','https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80','https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=900&q=80','https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=900&q=80','https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=80'];
export function seed(): CivicState {
 const locations: [string,string,number,number][] = [['01','Alger Centre',36.769,3.058],['01','Alger Centre',36.774,3.063],['01','Bab El Oued',36.795,3.05],['02','Oran',35.697,-.633],['03','Constantine',36.365,6.615],['04','Annaba',36.902,7.752],['05','Blida',36.47,2.829],['06','Setif',36.19,5.414],['07','Tlemcen',34.878,-1.315],['08','Bejaia',36.75,5.057],['09','Tizi Ouzou',36.712,4.049],['42','Tipaza',36.59,2.449],['30','Ghardaia',32.49,3.672],['31','Ouargla',31.951,5.327],['57','Touggourt',33.1,6.06]];
 const titles: Bilingual[] = [{ar:'حفرة عميقة قرب محطة الحافلات',en:'Deep pothole near the bus stop'},{ar:'تسرب مياه في شارع ديدوش مراد',en:'Water leak on Didouche Mourad Street'},{ar:'تراكم النفايات بجانب السوق',en:'Waste accumulating beside the market'},{ar:'إنارة معطلة في الحي',en:'Street lighting out in the neighborhood'},{ar:'رصيف متضرر أمام المدرسة',en:'Damaged sidewalk outside the school'},{ar:'إشارة مرور مكسورة عند التقاطع',en:'Broken road sign at the junction'},{ar:'بالوعة مسدودة بعد الأمطار',en:'Drain blocked after the rain'},{ar:'طريق متضرر في مدخل الحي',en:'Damaged road at the neighborhood entrance'},{ar:'مقعد مكسور في الحديقة',en:'Broken bench in the public garden'},{ar:'نفايات على جانب الطريق',en:'Rubbish along the roadside'},{ar:'حفرة خطيرة عند المنعطف',en:'Dangerous pothole at the bend'},{ar:'مصباح عمومي لا يعمل',en:'Public streetlight not working'},{ar:'تسرب مياه قرب الساحة',en:'Water leak near the town square'},{ar:'رصيف متشقق يعوق المشاة',en:'Cracked sidewalk obstructing pedestrians'},{ar:'بالوعة تحتاج إلى تنظيف',en:'Drain needs cleaning'}];
 const cats=['pothole','water','garbage','light','sidewalk','sign','drain','road','bench','garbage','pothole','light','water','sidewalk','drain'];
 const users: User[] = [{id:'demo-citizen',name:'Amine B.',contact:'amine@test.dz',role:'citizen',wilaya:'01',commune:'Alger Centre',notifications:true},{id:'municipality',name:'بلدية الجزائر الوسطى',contact:'baladiya@test.dz',role:'municipality',wilaya:'01',commune:'Alger Centre',notifications:true}];
 const reports: Report[] = locations.map(([wilaya,commune,lat,lng],i)=>{
  const created = new Date(Date.now()-(i+1)*7*3600000).toISOString();
  const status: Status = (['received','progress','sent','received','fixed'] as Status[])[i%5];
  const steps: Status[] = ['sent', ...(status==='sent'?[]:['received'] as Status[]), ...(['progress','fixed'].includes(status)?['progress'] as Status[]:[]), ...(status==='fixed'?['fixed'] as Status[]:[])];
  return {id:`DZ-${2026001+i}`,title:titles[i],description:{ar:'تمت ملاحظة هذا المشكل في الطريق العمومي. يرجى تدخل مصالح البلدية لحماية المارة وتحسين الحي.',en:'This issue was spotted on a public street. Municipal intervention is needed to keep pedestrians safe and improve the neighborhood.'},category:cats[i],wilaya,commune,lat,lng,photo:photoUrls[cats[i]==='garbage'?2:cats[i]==='light'?4:i%2],afterPhoto:status==='fixed'?photoUrls[3]:undefined,urgency:i%3===0?'dangerous':i%3===1?'medium':'low',status,created,authorId:i<2?'demo-citizen':`seed-${i%5}`,author:['Amine B.','Sara M.','Yacine K.','Nadia A.','Mohamed R.'][i%5],confirmations:[],baseConfirmations:[24,18,36,12,8,21,15,9,6,29,31,7,14,11,5][i],comments:[],timeline:steps.map((s,j)=>({status:s,date:new Date(new Date(created).getTime()+j*3600000).toISOString()}))};
 });
 return {reports,users,currentUserId:null,notices:[],tickets:[],lang:'ar'};
}
export const STORAGE_KEY='ain-el-mouaten-v1';
export function loadState(): CivicState {
 try {
  const stored=localStorage.getItem(STORAGE_KEY);
  if(stored){const parsed=JSON.parse(stored);if(Array.isArray(parsed.reports)&&Array.isArray(parsed.users)&&Array.isArray(parsed.notices)&&Array.isArray(parsed.tickets))return parsed;}
 } catch { /* Restore the demo dataset if saved data cannot be read. */ }
 const initial=seed();
 try {localStorage.setItem(STORAGE_KEY,JSON.stringify(initial));} catch { /* Saving actions display storage errors to the user. */ }
 return initial;
}
export function readPhoto(file: File): Promise<string> {
 return new Promise((resolve,reject)=>{
  if(!file.type.startsWith('image/')){reject(new Error('image'));return;}
  if(file.size>12*1024*1024){reject(new Error('size'));return;}
  const url=URL.createObjectURL(file); const image=new Image();
  image.onload=()=>{const scale=Math.min(1,1200/image.width,1200/image.height);const canvas=document.createElement('canvas');canvas.width=image.width*scale;canvas.height=image.height*scale;const context=canvas.getContext('2d');if(!context){URL.revokeObjectURL(url);reject(new Error('image'));return;}context.drawImage(image,0,0,canvas.width,canvas.height);URL.revokeObjectURL(url);resolve(canvas.toDataURL('image/jpeg',.72));};
  image.onerror=()=>{URL.revokeObjectURL(url);reject(new Error('image'));};image.src=url;
 });
}
