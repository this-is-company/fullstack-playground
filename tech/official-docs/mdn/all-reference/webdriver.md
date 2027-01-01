# WebDriver

목적지: [https://developer.mozilla.org/en-US/docs/Web/WebDriver](https://developer.mozilla.org/en-US/docs/Web/WebDriver)  
All 드롭다운 라벨: **WebDriver** (Technologies)

## 이 주제는 무엇인가

WebDriver는 외부 프로그램이 브라우저를 원격으로 살펴보고 조작하게 하는 자동화 인터페이스다. 플랫폼과 언어에 묶이지 않는 wire protocol이며, 명령 기반 자동화와 실시간 이벤트 통신을 모두 지원한다.

실제 사람이 브라우저를 쓰는 동작을 흉내 내므로, 교차 브라우저 테스트에 널리 쓰인다. 웹 작성자가 별도 제어 프로세스에서 브라우저를 자동화하는 테스트를 쓰도록 의도되었다.

두 갈래가 있다. **WebDriver classic**은 HTTP를 쓰고, **WebDriver BiDi**는 WebSocket으로 양방향·이벤트 기반 통신을 한다.

## 주요 용어

- **Local end / Remote end**: 자동화 클라이언트와, 명령을 받는 브라우저 쪽.
- **Session**: 자동화를 위해 연 브라우저 세션. classic에서는 New Session 명령으로 시작한다.
- **Capabilities**: 세션이 지원하는 기능. 클라이언트가 필요한 기능을 요구할 때도 쓴다.
- **Command**: 브라우저를 조작하는 한 번의 연산. classic은 HTTP 메서드와 경로로 보낸다.
- **Timeouts**: 스크립트 주입, 문서 탐색, 요소 찾기의 대기 한도.
- **Error**: classic 명령이 실패하면 4xx/5xx와 JSON 본문으로 돌아온다.
- **BiDi module / event**: BiDi에서 관련 명령과 이벤트를 묶은 단위, 그리고 브라우저가 보내는 알림.

## MDN이 보여 주는 하위 구역

도착 페이지는 **Reference**와 **Specifications**이다.

### Reference

- WebDriver BiDi — [WebDriver BiDi reference](https://developer.mozilla.org/en-US/docs/Web/WebDriver/Reference/BiDi)는 Modules, Commands, Events를 나눈다.
- WebDriver classic — [WebDriver classic reference](https://developer.mozilla.org/en-US/docs/Web/WebDriver/Reference/Classic)는 Commands와 Timeouts를 나눈다.
- Capabilities
- Errors

[WebDriver reference](https://developer.mozilla.org/en-US/docs/Web/WebDriver/Reference)의 제목은 WebDriver BiDi reference, WebDriver capabilities, WebDriver classic reference, WebDriver errors이다.

classic Commands 페이지가 나열한 명령 이름: Add Cookie, Back, Close Window, Create Virtual Pressure Source, Create Virtual Sensor, Delete All Cookies, Delete Cookie, Delete Virtual Pressure Source, Delete Virtual Sensor, Forward, Get All Cookies, Get Element Attribute, Get Element Property, Get Element Tag Name, Get Named Cookie, Get Timeouts, Get Title, Get Virtual Sensor Information, Get Window Handles, Get Window Rect, New Session, New Window, Refresh, Set Timeouts, Set Window Rect, Update Virtual Pressure Source, Update Virtual Sensor Reading. [WebDriver classic commands](https://developer.mozilla.org/en-US/docs/Web/WebDriver/Reference/Classic/Commands)

### Specifications

- WebDriver
- WebDriver BiDi

## 짧은 예

classic 명령은 HTTP로 보낸다. 페이지 제목을 읽는 연산의 이름은 **Get Title**이다. 클라이언트는 해당 엔드포인트에 요청하고, 성공하면 제목이 응답에 담긴다. 탐색이 끝나기를 기다리는 한도는 Timeouts가 정한다.

```text
자동화 클라이언트  --HTTP 명령-->  브라우저(remote end)
                 <--상태와 결과--
```

BiDi에서는 같은 일을 WebSocket 위의 명령으로 보내고, 탐색이 끝났다는 식의 알림을 이벤트로 받을 수 있다.
