# three-seals — 모두의 픽셀모험 개발본

Play 에 올라간 **모두의 픽셀모험**(`com.moduseries.pixeladventure`)의 **개발 원본**이다.
외부 의존성 없는 단일 HTML + PWA 구조다.

## 배포본과의 관계 — 여기를 고치고 sync 한다

배포는 별도 저장소 [`share-pixel-adventure`](https://github.com/SeungIlJang/share-pixel-adventure) 가 한다.
두 저장소는 **형제 폴더로 나란히** 두어야 한다. `sync.py` 가 `../three-seals` 를 찾는다.

```
ff3/
├─ three-seals/              ← 이 저장소 (개발 원본)
└─ share-pixel-adventure/
    ├─ docs/                 ← 배포본. GitHub Pages 로 서빙된다
    ├─ app/                  ← Capacitor 프로젝트 (AAB)
    └─ tools/sync.py         ← three-seals → docs 복사
```

고친 뒤에는 **반드시** `share-pixel-adventure` 쪽에서:

```
python tools/sync.py
```

`docs/index.html` 을 직접 고치면 다음 sync 때 덮어써진다.
`cp` 로 `index.html` 만 복사해서도 안 된다 — sync.py 가 `data/partN.js` 의 내용 해시를
`index.html` 의 `?v=` 에 찍어 **엔진과 데이터가 항상 같은 버전 쌍**으로 내려가게 한다.
이게 어긋나면 캐시 불일치로 깨진다.

앱은 OTA 다(`capacitor.config.json` 의 `server.url` → GitHub Pages). 그래서 **웹만 갱신하면
설치된 앱이 재빌드 없이 업데이트**된다. 네이티브 쪽(플러그인, `strings.xml` 의 AdMob 앱 ID,
`versionCode`)만 재빌드가 필요하다.

## 구성

| 경로 | 내용 |
|---|---|
| `index.html` | 게임 엔진 전체 |
| `data/partN.js` | 부별 콘텐츠(지역·적·이벤트). `definePart()` 로 등록된다 |
| `data/art.js`, `data/lang-*.js` | 아트·번역 산출물. `tools/` 로 만들어지지만 **커밋한다**(배포에 그대로 쓰인다) |
| `lang/src` → `lang/out` | 번역 원본과 빌드 결과 (`tools/i18n-*.cjs`) |
| `design/` | 아트 생성에 쓴 프롬프트 모음 |
| `tools/` | 아트·맵·번역 빌드 및 검사 스크립트, 전투 시뮬(`sim.js`) |
| `store-assets/` | Play 등록정보용 아이콘·스크린샷 |
| `PUBLISH.md` | 초기 출시 가이드(PWABuilder 경로). 현재 빌드 절차는 `share-pixel-adventure/app/BUILD.md` 가 최신이다 |

## 광고

광고 스위치와 실 ID 교체 절차는 **`share-pixel-adventure/app/BUILD.md`** 에 정리돼 있다.
요약하면 `ADS_ON = ADS_ENABLED && !AD_TRACK_TEST && !!ADMOB_REWARD_REAL` 셋이 다 맞아야 켜지고,
지금은 꺼져 있다. 광고는 프로덕션에서만 내보낸다 — 테스트 트랙에서는 구글 시험용 광고조차
띄우지 않는다. 전면광고는 `partEndAd()` 가 손가락이 떨어진 조용한 순간까지 미뤄서 띄운다
(오클릭 방지). **`window.InterAd.show()` 를 직접 부르지 말 것.**
