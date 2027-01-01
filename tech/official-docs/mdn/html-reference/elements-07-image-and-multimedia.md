# HTML 요소: Image and multimedia

MDN [HTML elements reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements)의 **Image and multimedia** 묶음이다. HTML은 이미지, 오디오, 비디오 같은 멀티미디어 자원을 지원한다.

이 파일의 요소 수: 6

목록으로 돌아가기: [00-index.md](00-index.md)

## `<area>` — 이미지 맵의 클릭 영역

미리 정한 클릭 영역이 있는 이미지 맵 안의 한 영역을 정의한다. 이미지 맵은 이미지 위의 기하 영역을 하이퍼링크와 연결한다.

**속성.** 대체 텍스트는 `alt`, 좌표는 `coords`, 영역의 모양은 `shape`다. 링크 주소는 `href`, 내려받기는 `download`, 관계는 `rel`, 열 위치는 `target`, 알림 URL은 `ping`이다. 적용 매체는 `media`, 리퍼러 정책은 `referrerpolicy`다.

**예시.**

```html
<map name="shop">
  <area shape="rect" coords="0,0,80,40" href="/sale" alt="세일">
</map>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/area](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/area)

## `<audio>` — 소리 콘텐츠

문서에 소리 콘텐츠를 넣는다. `src` 또는 `<source>`로 하나 이상의 소리 출처를 둘 수 있고, 브라우저가 알맞은 것을 고른다. `MediaStream`으로 스트리밍 미디어의 목적지가 될 수도 있다.

**속성.** 파일 주소는 `src`다. 재생 컨트롤은 `controls`, 자동 재생은 `autoplay`, 반복은 `loop`, 처음 음소거는 `muted`, 미리 받기는 `preload`다. 교차 출처 요청 방식은 `crossorigin`이다.

**예시.**

```html
<audio controls src="/hello.mp3"></audio>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/audio](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/audio)

## `<img>` — 이미지

문서에 이미지를 넣는다.

**속성.** 주소는 `src`, 대체 텍스트는 `alt`다. 반응형 후보는 `srcset`, 배치 너비 힌트는 `sizes`다. 너비와 높이는 `width`, `height`, 늦은 로딩은 `loading`, 가져오기 우선순위는 `fetchpriority`, 디코딩 방식은 `decoding`이다. 클라이언트 이미지 맵은 `usemap`, 서버 쪽 이미지 맵은 `ismap`이다. 교차 출처는 `crossorigin`, 리퍼러 정책은 `referrerpolicy`다.

**예시.**

```html
<img src="/logo.png" alt="상점 로고" width="120" height="40">
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img)

## `<map>` — 이미지 맵

`<area>`와 함께 클릭할 수 있는 링크 영역인 이미지 맵을 정의한다.

**속성.** 이미지와 연결할 이름은 `name`이다. 속성 목록이 `<map>`을 `name`의 적용 요소로 적는다.

**예시.**

```html
<img src="/shop.png" alt="매장 안내" usemap="#shop">
<map name="shop"></map>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/map](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/map)

## `<track>` — 시간 기반 텍스트 트랙

`<audio>`와 `<video>`의 자식으로 쓴다. 자막처럼 시간 기반 텍스트 트랙을 지정한다. 트랙 형식은 WebVTT, 파일 확장자는 `.vtt`다.

**속성.** 파일 주소는 `src`, 트랙 종류는 `kind`, 언어는 `srclang`, 사용자에게 보이는 제목은 `label`이다. 사용자 설정이 따로 없으면 켤 트랙은 `default`다. `kind`가 `subtitles`이면 `srclang`을 반드시 적는다.

**예시.**

```html
<video controls src="/talk.mp4">
  <track kind="subtitles" srclang="ko" src="/talk-ko.vtt" label="한국어">
</video>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/track](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/track)

## `<video>` — 비디오 재생기

비디오 재생을 지원하는 미디어 재생기를 문서에 넣는다. 소리만 있는 내용에도 쓸 수 있지만, 그 경우에는 `<audio>`가 더 알맞은 경험을 줄 수 있다.

**속성.** 주소는 `src`, 컨트롤은 `controls`, 자동 재생은 `autoplay`, 반복은 `loop`, 음소거는 `muted`, 미리 받기는 `preload`다. 재생 전 그림은 `poster`, 인라인 재생은 `playsinline`이다. 크기는 `width`, `height`, 교차 출처는 `crossorigin`이다.

**예시.**

```html
<video controls width="320" poster="/cover.jpg" src="/clip.mp4"></video>
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video)
