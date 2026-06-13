# PNU QuestMate V6 Complete

부산대 생활정보 + AI 퀘스트 + 고난도 QR 인증 + 하루 1개 스탬프 + 리워드 연계형 Netlify 프로토타입입니다.

## 핵심 기능
- 식단, 좌석현황, 공지사항, 학사일정 공개 페이지 연동
- 실시간 정보를 바탕으로 AI 퀘스트 생성
- 입장 QR, 현장코드, 현장 확인 문구, 체류시간, 퇴장 QR, 활동 기록 기반 체크인
- 스탬프 하루 1개 제한
- 25개 만점 등급제 및 리워드 신청 JSON 생성
- QR 출력용 `QR_PRINT_SHEET.html` 포함

## GitHub 업로드 구조
```txt
netlify/
  functions/
    pnu-data.js
    checkin.js
index.html
netlify.toml
package.json
QR_CODES.txt
QR_PRINT_SHEET.html
README.md
SECURITY.md
```

태블릿 업로드 때문에 함수 파일이 루트에 올라가면 파일 이름을 각각 아래처럼 바꾸세요.

```txt
netlify/functions/pnu-data.js
netlify/functions/checkin.js
```

## Netlify 설정
- Build command: 비워두기
- Publish directory: `.`

## 발표 설명
QuestMate는 기존 부산대 앱처럼 정보를 단순 조회하는 것이 아니라, 실시간 생활정보를 AI가 학생 맞춤형 퀘스트로 바꾸고 실제 수행 여부를 QR·현장코드·체류시간으로 확인하는 참여형 플랫폼입니다. 스탬프는 하루 1개만 지급되어 리워드 남용을 방지합니다.
