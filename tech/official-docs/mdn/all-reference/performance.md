# Performance

목적지: [https://developer.mozilla.org/en-US/docs/Web/Performance](https://developer.mozilla.org/en-US/docs/Web/Performance)  
All 드롭다운 라벨: **Performance** (Topics)

## 이 주제는 무엇인가

웹 성능은 로드 시간과 실행 중의 객관적 측정, 그리고 사용자가 느끼는 경험을 함께 본다. 사이트가 얼마나 빨리 뜨고, 상호작용이 가능해지며, 스크롤과 애니메이션이 얼마나 부드러운지를 묻는다. 객관 측정에는 로드 시간, 초당 프레임, 상호작용 가능 시점이 있고, 주관 경험은 콘텐츠가 뜨는 데 얼마나 걸린 것처럼 느껴지는지다.

응답이 늦을수록 떠나는 사용자가 늘어난다. 로드와 응답을 줄이고, 긴 꼬리 부분은 비동기로 받으면서 가능한 한 빨리 쓸 수 있게 만드는 일이 성능이다.

## 주요 용어

- **Critical rendering path**: HTML, CSS, JavaScript를 화면 픽셀로 바꾸는 순서. DOM, CSSOM, render tree, layout이 들어간다.
- **Latency**: 데이터가 출발지에서 목적지까지 가는 시간.
- **Lazy loading**: 첫 화면에 필요 없는 자원을 나중에 받는 전략.
- **Navigation timing / Resource timing**: 문서 탐색의 시간 측정과, 개별 자원 로드의 네트워크 시간 측정.
- **Performance budget**: 회귀를 막기 위한 한도. 파일 크기나 Time to Interactive 같은 지표에 걸 수 있다.
- **RUM / synthetic monitoring**: 실제 사용자 측정과, 실험실처럼 정해진 조건의 측정.
- **Jank**: 프레임이 밀려 애니메이션이나 스크롤이 끊기는 현상.

MDN이 가이드에서 든 체감 기준: 콘텐츠가 로드됨을 알리는 1초, 유휴 50ms, 애니메이션 16.7ms, 입력 응답 50–200ms.

## MDN이 보여 주는 하위 구역

도착 페이지는 **Web performance guides**, **Tutorials for beginners**, **Performance APIs**, **Profiling and tooling**, **References**이다.

### Web performance guides

- Performance fundamentals
- Populating the page: how browsers work
- Understanding latency
- Recommended Web Performance Timings: How long is too long?
- Using dns-prefetch
- Navigation and resource timings
- Optimizing startup performance
- Critical rendering path
- Lazy loading
- Speculative loading
- Performance budgets
- Performance Monitoring: RUM vs. synthetic monitoring
- CSS and JavaScript animation performance
- Animation performance and frame rate

[Web performance guides](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides) 목록도 같은 가이드들을 알파벳 순으로 보여 준다.

### Tutorials for beginners

- The "why" of web performance
- What is web performance?
- How do users perceive performance?
- Measuring performance
- Multimedia: images
- Multimedia: video
- JavaScript performance optimization
- HTML performance optimization
- CSS performance optimization
- The business case for web performance
- Web Performance best practices & tips

### Performance APIs

- High precision timing
- Long animation frame timing
- Monitoring bfcache blocking reasons
- Navigation timing
- Performance data
- Resource Timing API
- Server timing
- User Timing API

#### Related APIs

- Page Visibility API
- Background Tasks API
- Beacon API
- Intersection Observer API
- Media Capabilities API
- Network Information API
- Battery Status API
- Navigator.deviceMemory
- FetchEvent.preloadResponse

### Profiling and tooling

- Firefox Profiler Performance Features
- Profiling with the built-in profiler

### References

`/docs/Web/Performance/Reference`는 404였다. 허브 References가 나열한 항목은 다음과 같다.

#### HTML

- `<picture>` element
- `<video>` element
- `<source>` element
- `<img>` attributes (like `srcset`) for responsive images
- `rel="preload"` attribute for preloading content via HTML

#### CSS

- `will-change`

#### JavaScript

- DOMContentLoaded
- Garbage collection
- requestAnimationFrame

#### HTTP

- Content-encoding
- Resource hints via dns-prefetch, preconnect, prefetch, and prerender
- HTTP/2
- Client Hints

## 짧은 예

화면 밖 이미지는 스크롤이 가까워질 때까지 받지 않게 할 수 있다. [Lazy loading](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Lazy_loading)

```html
<img loading="lazy" src="image.jpg" alt="상품 사진" />
```

첫 화면에 꼭 필요한 이미지에는 `loading="lazy"`를 달지 않는다. 늦게 받으면 오히려 첫 화면이 비어 보일 수 있다.
