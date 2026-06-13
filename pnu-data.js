const SOURCES = {
  meals: 'https://m.pusan.ac.kr/ko/meals',
  seats: 'https://m.pusan.ac.kr/ko/seat',
  notices: 'https://m.pusan.ac.kr/ko/notice/cover/list/1?current=notice',
  academic: 'https://m.pusan.ac.kr/ko/notice/cover/list/1?current=haksa'
};
const headers = {'content-type':'application/json; charset=utf-8','access-control-allow-origin':'*','cache-control':'no-store'};
function strip(html){return String(html||'').replace(/<script[\s\S]*?<\/script>/gi,' ').replace(/<style[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&#039;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g,' ').trim();}
function uniquePush(arr, title, meta=''){ const t=String(title||'').trim(); if(t.length<6) return; if(!arr.some(x=>x.title===t)) arr.push({title:t.slice(0,150), meta}); }
function snippets(text, keywords, max=10){
  const arr=[];
  const chunks=text.split(/(?=(?:\d{4}[.\-]\d{2}[.\-]\d{2})|(?:\d{2}[.]\d{2})|공지|식단|잔여|열람실|학사|신청|모집|장학|수업|중식|석식|조식)/g);
  for(const raw of chunks){ const s=raw.trim(); if(s.length>8 && keywords.some(k=>s.includes(k))) uniquePush(arr,s); if(arr.length>=max) break; }
  if(arr.length<3){
    for(const k of keywords){ const idx=text.indexOf(k); if(idx>=0) uniquePush(arr,text.slice(Math.max(0,idx-40),idx+110)); if(arr.length>=max) break; }
  }
  return arr;
}
async function get(kind,url){
  try{
    const r=await fetch(url,{headers:{'user-agent':'Mozilla/5.0 PNU QuestMate V6'}});
    const html=await r.text(); const text=strip(html); let data=[];
    if(kind==='meals') data=snippets(text,['금정','샛벌','학생','조식','중식','석식','식단','등록된 식단','메뉴'],10);
    if(kind==='seats') data=snippets(text,['잔여','열람실','새벽벌','미리내','좌석','나노생명','이용가능'],10);
    if(kind==='notices') data=snippets(text,['공지','모집','신청','안내','장학','학생','비교과','행사'],10);
    if(kind==='academic') data=snippets(text,['학사','수업','성적','휴학','복학','등록','시험','수강'],10);
    return {ok:true,data,textLength:text.length,status:r.status,url};
  }catch(e){return {ok:false,data:[],error:e.message,url};}
}
exports.handler = async () => {
  const results = {};
  await Promise.all(Object.entries(SOURCES).map(async ([k,u])=>{ results[k]=await get(k,u); }));
  const fallback = {
    meals:[{title:'데모: 오늘 식단 확인 후 금정회관/학생식당 미션 수행',meta:'실시간 연결 실패 시 표시'}],
    seats:[{title:'데모: 새벽벌도서관 좌석현황 확인 후 학습 미션 수행',meta:'실시간 연결 실패 시 표시'}],
    notices:[{title:'데모: 최신 공지 확인 후 마감일 퀴즈 미션 수행',meta:'실시간 연결 실패 시 표시'}],
    academic:[{title:'데모: 학사일정 확인 후 이번 주 일정 정리',meta:'실시간 연결 실패 시 표시'}]
  };
  const out = {
    mode: Object.values(results).some(x=>x.ok&&x.data.length)?'live':'demo',
    meals: results.meals.data.length?results.meals.data:fallback.meals,
    seats: results.seats.data.length?results.seats.data:fallback.seats,
    notices: results.notices.data.length?results.notices.data:fallback.notices,
    academic: results.academic.data.length?results.academic.data:fallback.academic,
    diagnostics: Object.fromEntries(Object.entries(results).map(([k,v])=>[k,{ok:v.ok,count:v.data.length,error:v.error||null,textLength:v.textLength||0,status:v.status||null,url:v.url}]))
  };
  return {statusCode:200,headers,body:JSON.stringify(out)};
};
