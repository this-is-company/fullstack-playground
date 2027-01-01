# Using the Web Animations API

드롭다운 표기는 Using the Web animation API다. 가이드 문서 제목은 Using the Web Animations API다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API/Using_the_Web_Animations_API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API/Using_the_Web_Animations_API)

API 개요: [Web Animations API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API)

## 목적

JavaScript로 애니메이션을 만들고 재생을 제어하는 방법을 소개한다. Web Animations API는 브라우저의 애니메이션 엔진을 개발자가 JavaScript로 다루게 연다. CSS Animations와 CSS Transitions의 구현 바탕이 되도록 설계되었고, 웹에서 애니메이션하는 성능 좋은 방법 중 하나라고 가이드가 적는다. `requestAnimationFrame()`에 기대는 우회 없이 브라우저가 내부 최적화를 할 수 있게 한다.

대화형 애니메이션을 스타일시트에서 JavaScript로 옮기면 표현과 동작을 나눌 수 있다. 재생 방향을 바꾸려고 CSS 속성과 클래스를 요소에 계속 쓰는 DOM 중심 기법에 덜 기대게 된다. 선언적인 CSS와 달리, 속성 값과 지속 시간을 동적으로 정할 수도 있다.

가이드는 Alice in Wonderland를 소재로 한 예제로 CSS 애니메이션을 Web Animations API로 옮기고, `play()`, `pause()`, `reverse()`, `updatePlaybackRate()`로 재생을 제어하는 흐름을 보여 준다.

API 개요 문서는 깜빡이거나 움직이는 애니메이션이 일부 사용자에게 문제가 될 수 있으므로, 일시정지·끄기 수단과 동작 줄이기 선호를 고려하라고 적는다.

## 주요 용어

- **키프레임 객체**: CSS `@keyframes`에 대응하는 객체 배열. 각 객체가 한 키다. 기본적으로 키는 애니메이션 구간에 균등하게 배치되고, `offset`으로 위치를 직접 정할 수 있다.
- **타이밍 속성**: `duration`은 초가 아니라 밀리초다. 반복 횟수는 CSS의 `iteration-count`가 아니라 `iterations`다. 무한 반복은 문자열 `"infinite"`가 아니라 `Infinity`다. 기본 easing은 CSS의 `ease`가 아니라 `linear`다.
- **Element.animate()**: 요소에서 애니메이션을 만들고 재생하는 지름길. `Animation` 객체를 반환한다.
- **Animation**: 재생 제어와 타임라인을 제공한다. `play()`, `pause()`, `reverse()` 등이 여기에 있다.
- **KeyframeEffect**: 키프레임과 타이밍 옵션을 기술한다.
- **fill**: 애니메이션이 끝난 뒤 스타일을 유지하는 방식. 가이드는 채워진 애니메이션을 자동으로 제거하는 방법도 다룬다.
- 접근성: 동작 줄이기 미디어 쿼리.

## 짧은 예시

가이드가 CSS 애니메이션을 JavaScript로 옮길 때 보여 주는 형태를 짧게 줄인 것이다. 요소 `alice`가 3초 동안 한 바퀴 돌고, 무한 반복한다.

```js
document.getElementById("alice").animate(
  [
    { transform: "rotate(0)" },
    { transform: "rotate(360deg)" },
  ],
  {
    duration: 3000,
    iterations: Infinity,
  },
);
```

`getElementById`가 요소를 찾지 못하면 `animate`를 호출할 수 없다. 가이드의 원래 예시는 위치 보정용 `translate3d`와 색 키프레임도 함께 쓴다.
