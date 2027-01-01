# Web APIs 목록

개념 설명은 [../04-web-apis.md](../04-web-apis.md)에 있다. 이 폴더는 사용자가 본 상단 메뉴 **Web APIs** 드롭다운과, 그 드롭다운이 가리키는 전체 목록 [Web APIs](https://developer.mozilla.org/en-US/docs/Web/API)를 빠짐없이 옮겨 공부하기 위한 목록이다. 기준 페이지는 2027-01-01에 연 MDN 영문 페이지다.

드롭다운은 바로가기다. 전체 API와 interface는 Web APIs 페이지의 **Specifications** 목록과 **Interfaces** 목록에 있다.

## 드롭다운

패널 제목은 **Web APIs: Programming interfaces**이고, 제목 링크는 [Web APIs](https://developer.mozilla.org/en-US/docs/Web/API)다. 라벨은 메뉴에 보인 표기다.

**Web API reference**

- File system API
- Fetch API
- Geolocation API
- HTML DOM API
- Push API
- Service worker API
- See all… — 전체 목록으로 가는 바로가기이며 개별 API가 아니다.

**Web API guides**

- Using the Web animation API
- Using the Fetch API
- Working with the History API
- Using the Web speech API
- Using web workers

각 항목의 용도와 MDN 주소는 [dropdown.md](dropdown.md)에 있다. 여섯 API와 다섯 가이드의 목적, 주요 용어, 짧은 예시는 아래 노트에 있다.

| 드롭다운 항목 | 긴 노트 |
| --- | --- |
| File system API | [note-file-system-api.md](note-file-system-api.md) |
| Fetch API | [note-fetch-api.md](note-fetch-api.md) |
| Geolocation API | [note-geolocation-api.md](note-geolocation-api.md) |
| HTML DOM API | [note-html-dom-api.md](note-html-dom-api.md) |
| Push API | [note-push-api.md](note-push-api.md) |
| Service worker API | [note-service-worker-api.md](note-service-worker-api.md) |
| Using the Web animation API | [note-using-web-animations-api.md](note-using-web-animations-api.md) |
| Using the Fetch API | [note-using-fetch-api.md](note-using-fetch-api.md) |
| Working with the History API | [note-working-with-history-api.md](note-working-with-history-api.md) |
| Using the Web speech API | [note-using-web-speech-api.md](note-using-web-speech-api.md) |
| Using web workers | [note-using-web-workers.md](note-using-web-workers.md) |

드롭다운 표기와 Specifications 목록 이름이 다른 경우가 있다. File system API는 목록에서 File System API이고, Service worker API는 Service Worker API다. Using the Web animation API가 가리키는 가이드 제목은 Using the Web Animations API이고, Using the Web speech API가 가리키는 가이드 제목은 Using the Web Speech API다. 목록 파일은 Specifications와 Interfaces에 적힌 이름을 쓴다.

## 실제로 확인한 개수

**API.** Specifications 목록의 이름은 **149**개다. 같은 이름이 두 번 나오지는 않는다. 글자 묶음은 A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, R, S, T, U, V, W, X이다. Q, Y, Z 묶음은 없다.

| 파일 | 글자 | 이 목록의 API 수 |
| --- | --- | --- |
| [apis-a-c.md](apis-a-c.md) | A–C | 28 |
| [apis-d-h.md](apis-d-h.md) | D–H | 25 |
| [apis-i-p.md](apis-i-p.md) | I–P | 34 |
| [apis-r-x.md](apis-r-x.md) | R–X | 62 |

28 + 25 + 34 + 62 = 149이다.

글자별 개수는 A 3, B 8, C 17, D 5, E 4, F 8, G 3, H 5, I 7, J 1, K 1, L 2, M 6, N 3, O 1, P 13, R 3, S 14, T 4, U 6, V 4, W 30, X 1이다.

목록 페이지가 이름 옆에 붙인 표시는 실험적 39, 비표준 6, 폐기·제거 예정 4, 폐기 1이다. 한 API에 표시가 둘 이상 붙은 경우가 있어, 표시가 하나라도 있는 API는 46개다.

**Interface.** Interfaces 목록의 이름은 **1050**개다. 같은 이름이 두 번 나오지는 않는다. MDN은 이 목록을 interface, 즉 객체 타입의 목록이라고 소개하지만, 실제 목록에는 사전, `DOMHighResTimeStamp` 같은 타입, `console`도 들어 있다. `console`은 대문자 C 묶음과 따로 소문자 `c` 아래에 있다. 글자 묶음에 J는 없다.

| 파일 | 글자 | 이 목록의 항목 수 |
| --- | --- | --- |
| [interfaces-a-c.md](interfaces-a-c.md) | A–C, c | 192 |
| [interfaces-d-g.md](interfaces-d-g.md) | D–G | 140 |
| [interfaces-h-m.md](interfaces-h-m.md) | H–M | 199 |
| [interfaces-n-r.md](interfaces-n-r.md) | N–R | 174 |
| [interfaces-s.md](interfaces-s.md) | S | 160 |
| [interfaces-t-x.md](interfaces-t-x.md) | T–X | 185 |

192 + 140 + 199 + 174 + 160 + 185 = 1050이다.

글자별 개수는 A 44, B 26, C 121, c 1, D 41, E 18, F 33, G 48, H 91, I 38, K 4, L 11, M 55, N 25, O 9, P 76, Q 1, R 63, S 160, T 35, U 18, V 27, W 49, X 56이다.

목록 페이지가 이름 옆에 붙인 표시가 있는 항목은 238개다. 표시 횟수는 실험적 179, 폐기 54, 비표준 41, 폐기·제거 예정 7이다.

API 이름과 interface 이름은 서로 다른 목록이다. Fetch API는 API 목록에 있고, `fetch()`가 돌려주는 `Response`는 interface 목록에 있다.

## 항목마다 적은 내용

API마다 목록 이름, 목록 페이지의 상태 표시, 문서 요약을 줄인 한국어 설명, MDN 주소를 적었다. Interface마다 목록 이름, 상태 표시, 한 줄 한국어 역할, MDN 주소를 적었다. 역할은 각 문서의 요약을 요약한 것이며 MDN 한국어 번역문이 아니다.

`Point`의 MDN 주소는 목록이 가리키는 [WebKitPoint](https://developer.mozilla.org/en-US/docs/Web/API/WebKitPoint)이다. 이름은 목록에 적힌 `Point`를 그대로 두었다.

## 목록에 넣지 않은 것

각 API와 interface 문서 안의 메서드, 속성, 이벤트 이름은 이번 목록의 범위인 Web APIs 페이지의 두 목록이 아니라서 항목으로 펼치지 않았다. 드롭다운의 See all…은 API가 아니므로 149개에 넣지 않았다.

## 페이지를 다 읽지 못한 항목

Web APIs 목록 페이지와, 목록이 가리키는 149개 API 문서·1050개 항목 문서의 요약은 모두 열렸다. 요약이 비어 있거나 문서가 404인 이름은 없었다.

다만 일부 문서의 요약은 문장 중간에서 끝난다. `UI Events`, `AnimationTimeline`, `CSSStyleDeclaration`, `HmacImportParams`, `PaymentRequestUpdateEvent`, `OffscreenCanvas`, `OffscreenCanvasRenderingContext2D`, `PaintRenderingContext2D`가 그렇다. 해당 항목의 설명은 열려 있는 요약 문장만 줄였다.

`XRLightProbe` 요약은 `XRSession.requestLightProbe()`가 `XRLighting` 객체를 준다고 적는다. `XRLighting`은 Interfaces 목록에 없는 이름이라 목록 항목으로 넣지 않았다.

HTML DOM API 문서는 폐기·구식 요소 인터페이스로 `HTMLFrameElement`를 적지만, Web APIs 페이지의 Interfaces 목록에는 그 이름이 없다. 이 목록은 Interfaces 목록의 이름만 센다.
