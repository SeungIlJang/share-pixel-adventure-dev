# 모두의 픽셀모험 — Google Play 출시 가이드 (AAB)

이 게임은 외부 의존성 없는 **단일 HTML + PWA**입니다. 아래 파일이 준비되어 있습니다:

```
three-seals/
├─ index.html              (게임 본체, PWA 등록 포함)
├─ manifest.webmanifest    (앱 이름/아이콘/방향/색)
├─ service-worker.js       (오프라인 캐시)
├─ icon.svg               (앱 아이콘 - 일반)
├─ icon-maskable.svg      (앱 아이콘 - 마스커블)
├─ privacy-policy.html    (개인정보처리방침 - 이메일만 채우면 됨)
└─ PUBLISH.md             (이 문서)
```

> **먼저 할 일**: `privacy-policy.html` 의 `[여기에 연락용 이메일을 입력하세요]` 를 실제 이메일로 교체.

---

## 경로 A. PWABuilder (권장 · 안드로이드 스튜디오 불필요)

### 1) 웹에 호스팅 (HTTPS 필수, 무료)
`three-seals/` 폴더 전체를 아래 중 한 곳에 올립니다:
- **Netlify Drop**: https://app.netlify.com/drop 에 폴더를 드래그&드롭 → 즉시 URL 발급 (가장 빠름)
- **GitHub Pages**: 저장소에 올리고 Pages 활성화
- **Vercel / Cloudflare Pages** 등

업로드 후 `https://<당신주소>/index.html` 가 열리는지, `https://<당신주소>/manifest.webmanifest` 가 보이는지 확인.

### 2) PWA 동작 확인
크롬에서 게임 URL 접속 → F12 → **Application** 탭 → Manifest/Service Workers 가 정상 등록, 주소창에 "설치" 아이콘이 뜨면 OK.

### 3) PWABuilder로 AAB 생성
1. https://www.pwabuilder.com 접속 → 게임 URL 입력 → **Start**
2. 점수 확인 후 **Package For Stores → Android → Generate Package**
3. 입력값:
   - **Package ID**: `com.<당신아이디>.pixeladventure` (예: `com.terry.pixeladventure`) — **한 번 정하면 변경 불가**
   - **App name**: 모두의 픽셀모험
   - **Version**: 1.0.0 / **Version code**: 1
   - Signing key: **"Create new"** 선택(또는 보유 키 업로드)
4. 다운로드된 zip 안에 **`.aab`**, **서명 키(`signing.keystore` + 비밀번호)**, **`assetlinks.json`** 이 들어 있습니다.

> ⚠️ **서명 키와 비밀번호는 반드시 안전하게 백업**하세요. 분실하면 이후 앱 업데이트가 불가능합니다.

### 4) Digital Asset Links 연결 (TWA 필수)
zip 안의 `assetlinks.json` 을 호스팅의 **`/.well-known/assetlinks.json`** 경로에 올립니다
(`https://<당신주소>/.well-known/assetlinks.json` 로 열려야 함). PWABuilder 안내대로 진행.

→ 이제 **5) Play Console 업로드**(아래 공통) 로.

---

## 경로 B. Capacitor (완전 오프라인 번들 · 안드로이드 스튜디오 필요)

호스팅 없이 게임을 앱에 내장합니다. Node.js + Android Studio(SDK/JDK) 필요.

```bash
# 작업 폴더에서
npm init -y
npm i @capacitor/core @capacitor/cli @capacitor/android
npx cap init "모두의 픽셀모험" com.<당신아이디>.pixeladventure --web-dir=www
mkdir www && cp index.html manifest.webmanifest service-worker.js icon.svg icon-maskable.svg www/
npx cap add android
npx cap sync android
npx cap open android      # Android Studio 열림
```
Android Studio에서: `build.gradle`의 `applicationId`/`versionCode`/`versionName` 확인 →
**Build → Generate Signed Bundle → Android App Bundle** → 키스토어 생성/선택 → `.aab` 생성.
(아이콘은 `res/mipmap`에 넣거나 Image Asset Studio로 생성)

→ 이제 **5) Play Console 업로드** 로.

---

## 5) Google Play Console (공통)

1. **개발자 등록**: https://play.google.com/console — 최초 1회 **$25**
2. **앱 만들기** → 이름/언어/게임/무료 선택
3. **AAB 업로드**: 테스트 → **내부 테스트** 트랙에 먼저 올려 설치 확인 → 이후 프로덕션
4. **스토어 등록정보** 작성:
   - 앱 아이콘 **512×512 PNG** (아래 '아이콘 PNG' 참고)
   - **피처 그래픽 1024×500**
   - **휴대전화 스크린샷 2장 이상** (가로, 게임 화면 캡처)
   - 짧은 설명 / 전체 설명
5. **정책/설정**:
   - **개인정보처리방침 URL**: `https://<당신주소>/privacy-policy.html`
   - **데이터 보안** 양식: "데이터를 수집·공유하지 않음" 으로 신고
   - **콘텐츠 등급** 설문 작성
   - **타깃 연령층**, 광고 포함 여부("아니요")
6. 검토 제출 → 승인 후 게시

---

## 아이콘 PNG / 스크린샷 뽑기
- **아이콘 512 PNG**: `icon.svg` 를 브라우저로 열고 스크린샷하거나, 온라인 SVG→PNG 변환(예: svgtopng) 사용. PWABuilder는 매니페스트의 SVG로 각 크기를 자동 생성합니다.
- **스크린샷**: 게임을 가로 화면으로 실행 → 전투/필드/타이틀 장면을 캡처(최소 2장). 가로 1920×1080 권장.
- **피처 그래픽 1024×500**: 타이틀 화면을 바탕으로 간단히 제작.

## 참고 (게임 특이사항 — 모두 반영됨)
- 오프라인 동작 ✓ (서비스워커 캐시)
- 가로 모드 고정 ✓ (manifest `orientation: landscape`)
- 전체화면 ✓ (manifest `display: fullscreen`)
- 오디오는 첫 터치에 활성화 ✓ (브라우저 정책 준수)
- 네트워크·광고·추적 없음 ✓ (데이터 보안 "수집 없음")
