# Media

목적지: [https://developer.mozilla.org/en-US/docs/Web/Media](https://developer.mozilla.org/en-US/docs/Web/Media)  
All 드롭다운 라벨: **Media** (Topics)

## 이 주제는 무엇인가

웹의 미디어 기술은 오디오, 비디오, 이미지를 보여 주고, 만들고, 다루는 방법을 모은 것이다. HTML 요소, DOM 인터페이스, 여러 API가 함께 나온다. docs/Web은 형식, 코덱, 프로토콜, API, 문서와 앱에 영상·음성·이미지를 넣고 스트리밍하는 기법이라고 설명한다.

이미지의 `alt`, 비디오의 자막처럼 접근성과도 바로 이어진다.

## 주요 용어

- **Codec**: 오디오·비디오를 압축하고 푸는 방식. 컨테이너 형식과 구분한다.
- **Adaptive streaming**: 네트워크 상태에 따라 비트레이트를 바꾸는 스트리밍. MDN 허브는 DASH를 이 예로 든다.
- **Autoplay**: 페이지를 열자마자 재생하는 동작. 브라우저가 막는 경우가 많아 조심스럽게 써야 한다.
- **`<track>` / WebVTT**: 자막·캡션 같은 시간 맞춤 텍스트. `.vtt` 파일.
- **MediaStream**: 카메라·마이크에서 잡은 오디오·비디오 흐름.
- **Web Audio API**: 소리를 만들고, 거르고, 실시간으로 다루는 API.
- **WebRTC**: 중간 서버 없이 두 피어가 실시간 오디오·비디오와 임의 데이터를 주고받는 기술.

## MDN이 보여 주는 하위 구역

도착 페이지는 **Guides**, **References**, **Related topics**이다.

### Guides

- Audio and Video Delivery
- Audio and Video manipulation
- Autoplay guide for media and Web Audio APIs
- DASH Adaptive Streaming for HTML 5 Video
- Streaming audio and video
- Media types and formats on the web
- Using images in HTML

[Media guides](https://developer.mozilla.org/en-US/docs/Web/Media/Guides) 목록에는 DASH 항목이 없고, 형식 가이드 제목이 조금 다르다. 허브가 보여 준 이름은 위 목록이다.

`/docs/Web/Media/Reference`는 404였다. 레퍼런스 항목은 허브 본문에 있다.

### References

#### HTML

- `<audio>`
- `<video>`
- `<track>`
- `<source>`

#### APIs

- Media Capabilities API
- Media Capture and Streams API
- Media Session API
- MediaStream Recording API
- Web Audio API
- WebRTC

### Related topics

- Accessible multimedia
- Canvas API
- WebGL
- WebXR
- WebVR (WebXR로 대체되었고, 곧 브라우저에서 제거될 예정이라고 적혀 있다)
- Web Audio spatialization basics

## 짧은 예

비디오에 영어 캡션을 붙인다. [track](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/track)

```html
<video controls src="friday.mp4">
  <track
    default
    kind="captions"
    srclang="en"
    label="English"
    src="friday.vtt" />
</video>
```

`kind="captions"`는 대사뿐 아니라 효과음 같은 소리 정보까지 담는 자막에 쓴다. 형식이 여러 개면 `<source>`를 여러 개 둔다.
