# CSS 함수

출처는 CSS reference가 연결하는 [CSS functions](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/Functions)다. 묶음은 그 페이지의 함수 그룹을 따른다. Alphabetical index of functions에는 **115**개가 있다. reference 알파벳 색인의 함수는 **116**개이며, 색인에만 있는 이름은 `param()`이다. `stylistic()` 같은 글꼴 함수 6개는 Functions 페이지의 Font functions 묶음에만 있고, 개별 문서 대신 `font-variant-alternates`의 해당 절로 연결된다.

목록으로 돌아가기: [00-index.md](00-index.md)

## Translate functions

### `translateX()`

**역할.** 가로 이동

2D 평면에서 요소를 가로로 옮긴다.

**예시.**

```css
.card { transform: translateX(8px); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/translateX](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/translateX)

### `translateY()`

**역할.** 세로 이동

2D 평면에서 요소를 세로로 옮긴다.

**예시.**

```css
.card { transform: translateY(8px); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/translateY](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/translateY)

### `translateZ()`

**역할.** 깊이 이동

3D 공간에서 요소를 z축으로 옮긴다. 보는 쪽에 가까워지거나 멀어진다.

**예시.**

```css
.card { transform: translateZ(20px); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/translateZ](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/translateZ)

### `translate()`

**역할.** 2D 이동

요소를 가로와 세로 방향으로 다시 놓는다.

**예시.**

```css
.card { transform: translate(8px, 4px); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/translate](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/translate)

### `translate3d()`

**역할.** 3D 이동

요소를 3D 공간에서 다시 놓는다.

**예시.**

```css
.card { transform: translate3d(8px, 4px, 12px); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/translate3d](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/translate3d)

## Rotation functions

### `rotateX()`

**역할.** 가로축 회전

요소를 x축, 즉 가로축을 중심으로 회전한다. 모양은 찌그러지지 않는다.

**예시.**

```css
.card { transform: rotateX(20deg); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/rotateX](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/rotateX)

### `rotateY()`

**역할.** 세로축 회전

요소를 y축, 즉 세로축을 중심으로 회전한다.

**예시.**

```css
.card { transform: rotateY(20deg); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/rotateY](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/rotateY)

### `rotateZ()`

**역할.** 깊이축 회전

요소를 z축을 중심으로 회전한다.

**예시.**

```css
.card { transform: rotateZ(20deg); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/rotateZ](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/rotateZ)

### `rotate()`

**역할.** 2D 회전

2D 평면의 고정점을 중심으로 요소를 회전한다. 모양은 찌그러지지 않는다.

**예시.**

```css
.card { transform: rotate(12deg); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/rotate](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/rotate)

### `rotate3d()`

**역할.** 3D 축 회전

3D 공간의 고정 축을 중심으로 요소를 회전한다.

**예시.**

```css
.card { transform: rotate3d(1, 1, 0, 20deg); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/rotate3d](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/rotate3d)

## Scaling functions

### `scaleX()`

**역할.** 가로 확대

요소를 x축 방향, 즉 가로로 크기 조절한다.

**예시.**

```css
.card { transform: scaleX(1.1); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/scaleX](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/scaleX)

### `scaleY()`

**역할.** 세로 확대

요소를 y축 방향, 즉 세로로 크기 조절한다.

**예시.**

```css
.card { transform: scaleY(1.1); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/scaleY](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/scaleY)

### `scaleZ()`

**역할.** 깊이 확대

요소를 z축 방향으로 크기 조절한다.

**예시.**

```css
.card { transform: scaleZ(1.1); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/scaleZ](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/scaleZ)

### `scale()`

**역할.** 2D 확대

2D 평면에서 요소의 크기를 바꾼다. 가로와 세로를 다른 배율로 바꿀 수 있다.

**예시.**

```css
.card { transform: scale(1.1, 0.9); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/scale](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/scale)

### `scale3d()`

**역할.** 3D 확대

3D 공간에서 요소의 크기를 바꾼다. 세 축을 다른 배율로 바꿀 수 있다.

**예시.**

```css
.card { transform: scale3d(1.1, 0.9, 1); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/scale3d](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/scale3d)

## Skew functions

### `skewX()`

**역할.** 가로 기울임

2D 평면에서 요소를 가로 방향으로 기울인다.

**예시.**

```css
.card { transform: skewX(8deg); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/skewX](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/skewX)

### `skewY()`

**역할.** 세로 기울임

2D 평면에서 요소를 세로 방향으로 기울인다.

**예시.**

```css
.card { transform: skewY(8deg); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/skewY](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/skewY)

### `skew()`

**역할.** 2D 기울임

2D 평면에서 요소를 기울인다.

**예시.**

```css
.card { transform: skew(8deg, 4deg); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/skew](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/skew)

## Matrix functions

### `matrix()`

**역할.** 2D 행렬 변환

동차 2D 변환 행렬을 정의한다.

**예시.**

```css
.card { transform: matrix(1, 0, 0, 1, 8, 4); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/matrix](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/matrix)

### `matrix3d()`

**역할.** 3D 행렬 변환

4×4 동차 행렬로 3D 변환을 정의한다.

**예시.**

```css
.card { transform: matrix3d(1,0,0,0, 0,1,0,0, 0,0,1,0, 8,4,0,1); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/matrix3d](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/matrix3d)

## Perspective functions

### `perspective()`

**역할.** 변환 원근

사용자와 z=0 평면 사이의 거리를 정하는 변환이다. 2D 화면을 3D처럼 보는 원근을 준다.

**예시.**

```css
.card { transform: perspective(600px); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/perspective](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/perspective)

## Basic arithmetic

### `calc()`

**역할.** 값 계산

CSS 속성 값을 적을 때 계산을 하게 한다. 길이, 각도, 시간, 백분율, 숫자 등에 쓸 수 있다.

**예시.**

```css
.card { width: calc(100% - 2rem); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/calc](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/calc)

### `calc-size()`

**역할.** 고유 크기 계산

`auto`, `fit-content`, `max-content` 같은 고유 크기 값에 계산을 하게 한다. 보통의 `calc()`는 이를 지원하지 않는다.

MDN 표시: experimental.

**예시.**

```css
.card { width: calc-size(auto, size); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/calc-size](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/calc-size)

## Comparison functions

### `min()`

**역할.** 최솟값

쉼표로 나눈 식 가운데 가장 작은 값을 속성 값으로 정한다.

**예시.**

```css
.card { width: min(40rem, 100%); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/min](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/min)

### `max()`

**역할.** 최댓값

쉼표로 나눈 식 가운데 가장 큰 값을 속성 값으로 정한다.

**예시.**

```css
.card { width: max(20rem, 50%); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/max](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/max)

### `clamp()`

**역할.** 범위 제한

값을 최솟값과 최댓값 사이로 제한한다. 최솟값, 선호값, 최댓값을 받는다.

**예시.**

```css
.card { width: clamp(16rem, 40vw, 40rem); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/clamp](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/clamp)

## Stepped value functions

### `round()`

**역할.** 반올림

선택한 반올림 전략으로 숫자를 반올림해 돌려준다.

**예시.**

```css
.card { width: round(nearest, 10.4px, 1px); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/round](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/round)

### `mod()`

**역할.** 모듈로

첫 값을 둘째 값으로 나눈 나머지를 돌려준다. 결과의 부호는 나누는 수의 부호를 따른다.

**예시.**

```css
.n { width: mod(18px, 5px); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/mod](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/mod)

### `progress()`

**역할.** 진행 비율

한 값이 시작 값과 끝 값 사이에서 어디에 있는지를 나타내는 숫자를 돌려준다.

**예시.**

```css
.bar { opacity: progress(30, 0, 100); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/progress](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/progress)

### `rem()`

**역할.** 나머지

첫 값을 둘째 값으로 나눈 나머지를 돌려준다. 결과의 부호는 나누어지는 수의 부호를 따른다.

**예시.**

```css
.n { width: rem(18px, 5px); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/rem](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/rem)

## Trigonometric functions

### `sin()`

**역할.** 사인

수의 사인을 돌려준다. 결과는 -1과 1 사이다. 인자가 각도이면 라디안으로 해석한다.

**예시.**

```css
.card { rotate: calc(sin(45deg) * 20deg); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/sin](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/sin)

### `cos()`

**역할.** 코사인

수의 코사인을 돌려준다. 결과는 -1과 1 사이다.

**예시.**

```css
.card { width: calc(cos(45deg) * 10rem); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/cos](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/cos)

### `tan()`

**역할.** 탄젠트

수의 탄젠트를 돌려준다.

**예시.**

```css
.card { width: calc(tan(20deg) * 10rem); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/tan](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/tan)

### `asin()`

**역할.** 역사인

-1과 1 사이 수의 역사인을 돌려준다. 결과는 -90deg와 90deg 사이의 각도다.

**예시.**

```css
.card { rotate: asin(0.5); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/asin](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/asin)

### `acos()`

**역할.** 역코사인

-1과 1 사이 수의 역코사인을 돌려준다. 결과는 0deg와 180deg 사이의 각도다.

**예시.**

```css
.card { rotate: acos(0.5); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/acos](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/acos)

### `atan()`

**역할.** 역탄젠트

실수 하나의 역탄젠트를 돌려준다. 결과는 -90deg와 90deg 사이의 각도다.

**예시.**

```css
.card { rotate: atan(1); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/atan](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/atan)

### `atan2()`

**역할.** 두 값의 역탄젠트

두 실수의 역탄젠트를 돌려준다. 결과는 -180deg와 180deg 사이의 각도다.

**예시.**

```css
.card { rotate: atan2(1, 1); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/atan2](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/atan2)

## Exponential functions

### `pow()`

**역할.** 거듭제곱

밑을 지수만큼 거듭제곱한 값을 돌려준다.

**예시.**

```css
.card { width: calc(pow(2, 3) * 1rem); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/pow](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/pow)

### `sqrt()`

**역할.** 제곱근

수의 제곱근을 돌려준다.

**예시.**

```css
.card { width: calc(sqrt(4) * 1rem); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/sqrt](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/sqrt)

### `hypot()`

**역할.** 빗변 길이

매개변수 제곱의 합의 제곱근을 돌려준다.

**예시.**

```css
.card { width: hypot(3rem, 4rem); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/hypot](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/hypot)

### `log()`

**역할.** 로그

수의 로그를 돌려준다.

**예시.**

```css
.card { width: calc(log(8, 2) * 1rem); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/log](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/log)

### `exp()`

**역할.** 지수

자연상수 e를 주어진 수만큼 거듭제곱한 값을 돌려준다.

**예시.**

```css
.card { width: calc(exp(1) * 1rem); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/exp](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/exp)

## Random value functions

### `random()`

**역할.** 범위 안 난수

지정한 범위 안에서 난수를 만든다. 단계 간격으로 가능한 값을 제한할 수 있다.

**예시.**

```css
.card { width: random(10rem, 20rem); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/random](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/random)

### `random-item()`

**역할.** 목록에서 무작위 선택

값 목록에서 하나를 무작위로 골라 속성 값으로 쓴다.

MDN 표시: experimental.

**예시.**

```css
.card { color: random-item(auto, navy, teal); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/random-item](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/random-item)

## Sign-related functions

### `abs()`

**역할.** 절댓값

인자의 절댓값을 입력과 같은 타입으로 돌려준다.

**예시.**

```css
.card { margin-left: abs(-8px); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/abs](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/abs)

### `sign()`

**역할.** 부호

인자가 음수이면 -1, 양수이면 +1, 0이면 그 0의 부호를 돌려준다.

**예시.**

```css
.card { translate: calc(sign(-4) * 8px); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/sign](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/sign)

## Filter functions

### `blur()`

**역할.** 흐림

입력 이미지에 가우시안 흐림을 적용한다.

**예시.**

```css
.photo { filter: blur(2px); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/blur](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/blur)

### `brightness()`

**역할.** 밝기

선형 배율을 적용해 이미지나 요소를 더 밝거나 더 어둡게 한다. `filter`와 `backdrop-filter`에 쓴다.

**예시.**

```css
.photo { filter: brightness(1.1); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/brightness](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/brightness)

### `contrast()`

**역할.** 대비

입력 이미지의 대비를 조정한다.

**예시.**

```css
.photo { filter: contrast(1.2); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/contrast](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/contrast)

### `drop-shadow()`

**역할.** 그림자

입력 이미지에 그림자 효과를 적용한다.

**예시.**

```css
.photo { filter: drop-shadow(0 2px 2px #0006); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/drop-shadow](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/drop-shadow)

### `grayscale()`

**역할.** 회색조

입력 이미지를 회색조로 바꾼다.

**예시.**

```css
.photo { filter: grayscale(1); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/grayscale](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/grayscale)

### `hue-rotate()`

**역할.** 색상 회전

요소와 그 내용의 색상을 회전한다.

**예시.**

```css
.photo { filter: hue-rotate(30deg); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/hue-rotate](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/hue-rotate)

### `invert()`

**역할.** 색 반전

입력 이미지의 색 샘플을 반전한다.

**예시.**

```css
.photo { filter: invert(1); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/invert](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/invert)

### `opacity()`

**역할.** 필터 투명도

입력 이미지에 투명도를 적용한다.

**예시.**

```css
.photo { filter: opacity(0.7); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/opacity](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/opacity)

### `saturate()`

**역할.** 채도

입력 이미지의 채도를 높이거나 낮춘다.

**예시.**

```css
.photo { filter: saturate(1.3); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/saturate](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/saturate)

### `sepia()`

**역할.** 세피아

입력 이미지를 세피아로 바꿔 더 따뜻한 노란빛·갈색으로 보이게 한다.

**예시.**

```css
.photo { filter: sepia(0.6); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/sepia](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/filter-function/sepia)

## Color functions

### `rgb()`

**역할.** 빨강·초록·파랑 색

sRGB 색 공간에서 빨강, 초록, 파랑 성분으로 색을 표현한다. 선택적 알파가 투명도를 나타낸다.

**예시.**

```css
.btn { color: rgb(20 40 80); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/rgb](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/rgb)

### `hsl()`

**역할.** 색상·채도·명도 색

sRGB 색 공간에서 색상, 채도, 명도로 색을 표현한다.

**예시.**

```css
.btn { color: hsl(220 60% 30%); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/hsl](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/hsl)

### `hwb()`

**역할.** 색상·흰색·검정 색

sRGB 색 공간에서 색상, 흰색의 양, 검정의 양으로 색을 표현한다.

**예시.**

```css
.btn { color: hwb(220 20% 30%); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/hwb](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/hwb)

### `lch()`

**역할.** LCH 색

명도, 채도, 색상으로 색을 표현한다. `lab()`과 같은 L축을 쓰고, 채도와 색상은 극좌표다.

**예시.**

```css
.btn { color: lch(40% 50 260); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/lch](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/lch)

### `oklch()`

**역할.** Oklch 색

Oklab 색 공간의 원통 좌표로 색을 표현한다. 명도, 채도, 색상을 쓴다.

**예시.**

```css
.btn { color: oklch(45% 0.12 260); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/oklch](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/oklch)

### `lab()`

**역할.** Lab 색

CIE L*a*b* 색 공간에서 색을 표현한다.

**예시.**

```css
.btn { color: lab(40% 20 -30); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/lab](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/lab)

### `oklab()`

**역할.** Oklab 색

사람이 색을 지각하는 방식에 가깝게 만든 Oklab 색 공간에서 색을 표현한다.

**예시.**

```css
.btn { color: oklab(45% 0.02 -0.08); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/oklab](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/oklab)

### `color()`

**역할.** 지정 색 공간의 색

대부분의 다른 색 함수가 쓰는 sRGB가 아니라, 지정한 색 공간에서 색을 적게 한다.

**예시.**

```css
.btn { color: color(display-p3 0.2 0.3 0.6); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/color)

### `color-mix()`

**역할.** 색 혼합

하나 이상의 색을 받아, 지정한 색 공간에서 지정한 양만큼 섞은 결과를 돌려준다.

**예시.**

```css
.btn { color: color-mix(in srgb, navy 70%, white); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/color-mix](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/color-mix)

### `contrast-color()`

**역할.** 대비 색

색 하나를 받아 그와 대비되는 색을 돌려준다. 흔히 WCAG AA 최소 대비를 맞추려 한다.

**예시.**

```css
.btn { color: contrast-color(navy); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/contrast-color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/contrast-color)

### `device-cmyk()`

**역할.** 장치 CMYK 색

시안, 마젠타, 노랑, 검정 성분으로 장치에 의존하는 CMYK 색을 표현한다.

**예시.**

```css
.print { color: device-cmyk(0 0.2 0.4 0.1); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/device-cmyk](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/device-cmyk)

### `alpha()`

**역할.** 알파만 바꾸기

원래 색의 색 성분은 그대로 두고 알파, 즉 투명도만 바꾼 같은 색을 돌려준다.

**예시.**

```css
.btn { color: alpha(from navy / 50%); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/alpha](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/alpha)

### `light-dark()`

**역할.** 색 구성에 따른 값

색 두 개 또는 이미지 두 개를 받아, `prefers-color-scheme` 미디어 기능 없이 활성 색 구성에 따라 하나를 돌려준다.

**예시.**

```css
.btn { color: light-dark(navy, white); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/light-dark](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/light-dark)

### `dynamic-range-limit-mix()`

**역할.** 동적 범위 제한 혼합

서로 다른 동적 범위 제한 키워드를 지정한 양으로 섞어 사용자 정의 최대 휘도 제한을 만든다.

MDN 표시: experimental.

**예시.**

```css
.hdr { dynamic-range-limit: dynamic-range-limit-mix(standard 70%, no-limit 30%); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/dynamic-range-limit-mix](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/dynamic-range-limit-mix)

## Gradient functions

### `linear-gradient()`

**역할.** 선형 그라데이션

직선을 따라 둘 이상의 색이 점진적으로 바뀌는 이미지를 만든다. 결과는 `<image>`의 일종인 `<gradient>`다.

**예시.**

```css
.hero { background: linear-gradient(navy, white); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient/linear-gradient](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient/linear-gradient)

### `radial-gradient()`

**역할.** 원형 그라데이션

원점에서 방사되는 둘 이상의 색 전환 이미지를 만든다. 모양은 원이나 타원일 수 있다.

**예시.**

```css
.hero { background: radial-gradient(circle, white, navy); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient/radial-gradient](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient/radial-gradient)

### `conic-gradient()`

**역할.** 원뿔 그라데이션

중심점 주위를 회전하는 색 전환 이미지를 만든다. 원형 차트나 색상환에 쓴다.

**예시.**

```css
.hero { background: conic-gradient(navy, white, navy); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient/conic-gradient](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient/conic-gradient)

### `repeating-linear-gradient()`

**역할.** 반복 선형 그라데이션

선형 그라데이션과 같은 인자를 받되, 색 정지를 컨테이너 전체에 반복한다.

**예시.**

```css
.hero { background: repeating-linear-gradient(navy 0 8px, white 8px 16px); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient/repeating-linear-gradient](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient/repeating-linear-gradient)

### `repeating-radial-gradient()`

**역할.** 반복 원형 그라데이션

원형 그라데이션과 같은 인자를 받되, 색 정지를 컨테이너 전체에 반복한다.

**예시.**

```css
.hero { background: repeating-radial-gradient(navy 0 8px, white 8px 16px); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient/repeating-radial-gradient](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient/repeating-radial-gradient)

### `repeating-conic-gradient()`

**역할.** 반복 원뿔 그라데이션

중심점 주위를 도는 그라데이션을 반복하는 이미지를 만든다.

**예시.**

```css
.hero { background: repeating-conic-gradient(navy 0 20deg, white 20deg 40deg); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient/repeating-conic-gradient](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient/repeating-conic-gradient)

## Image functions

### `image()`

**역할.** 이미지 값

`url()`과 비슷하게 `<image>`를 정의하되, 방향, 미디어 프래그먼트로 일부만 보이기, 이미지를 그릴 수 없을 때의 단색 대체를 더할 수 있다.

**예시.**

```css
.hero { background: image("photo.png", navy); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/image/image](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/image/image)

### `image-set()`

**역할.** 해상도별 이미지

주어진 이미지 집합에서 브라우저가 가장 알맞은 것을 고르게 한다. 주로 고밀도 화면에 쓴다.

**예시.**

```css
.hero { background: image-set("a.png" 1x, "b.png" 2x); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/image/image-set](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/image/image-set)

### `cross-fade()`

**역할.** 이미지 교차 혼합

둘 이상의 이미지를 지정한 투명도로 섞는다. 단색으로 물들이거나 일부만 강조하는 데 쓸 수 있다.

**예시.**

```css
.hero { background: cross-fade(url(a.png) 60%, url(b.png)); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/cross-fade](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/cross-fade)

### `element()`

**역할.** 요소를 이미지로

임의의 HTML 요소에서 만든 `<image>` 값을 정의한다. 그 요소가 바뀌면 이 값을 쓰는 속성도 자동으로 갱신된다.

MDN 표시: experimental.

**예시.**

```css
.thumb { background: element(#preview); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/element](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/element)

### `paint()`

**역할.** 페인트 워크릿 이미지

PaintWorklet으로 만든 `<image>` 값을 정의한다.

**예시.**

```css
.hero { background: paint(checker); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/image/paint](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/image/paint)

## Counter functions

### `counter()`

**역할.** 카운터 값

이름 있는 카운터가 있으면 그 현재 값을 나타내는 문자열을 돌려준다.

**예시.**

```css
li::marker { content: counter(item); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/counter](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/counter)

### `counters()`

**역할.** 중첩 카운터

중첩된 카운터의 마커를 합치게 한다. 이름 있는 카운터와 중첩 카운터의 현재 값을 주어진 문자열로 이어 붙인다.

**예시.**

```css
li::marker { content: counters(item, "."); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/counters](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/counters)

### `symbols()`

**역할.** 인라인 카운터 스타일

`list-style` 같은 속성의 값으로 카운터 스타일을 바로 정의한다. `@counter-style`보다 단순하고 기능은 적다.

**예시.**

```css
ol { list-style: symbols(cyclic "*" "+"); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/symbols](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/symbols)

## Basic shapes

### `circle()`

**역할.** 원 모양

반지름과 위치로 원을 정의한다. `<basic-shape>` 가운데 하나다.

**예시.**

```css
.badge { clip-path: circle(40%); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/basic-shape/circle](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/basic-shape/circle)

### `ellipse()`

**역할.** 타원 모양

`<basic-shape>` 가운데 하나다. 타원을 정의한다.

**예시.**

```css
.badge { clip-path: ellipse(40% 30%); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/basic-shape/ellipse](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/basic-shape/ellipse)

### `inset()`

**역할.** 안쪽 직사각형

기준 상자의 각 변에서 지정한 안쪽 거리로 직사각형을 정의한다.

**예시.**

```css
.badge { clip-path: inset(10%); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/basic-shape/inset](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/basic-shape/inset)

### `rect()`

**역할.** 위·왼쪽 기준 직사각형

포함 블록의 위쪽과 왼쪽 가장자리에서 지정한 거리로 직사각형을 만든다. `clip-path`, `offset-path`, `border-shape`에 쓸 수 있다.

**예시.**

```css
.badge { clip-path: rect(0 10rem 6rem 0); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/basic-shape/rect](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/basic-shape/rect)

### `xywh()`

**역할.** 위치와 크기 직사각형

포함 블록의 왼쪽·위 거리와 너비·높이로 직사각형을 만든다.

**예시.**

```css
.badge { clip-path: xywh(0 0 10rem 6rem); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/basic-shape/xywh](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/basic-shape/xywh)

### `polygon()`

**역할.** 다각형

꼭짓점을 나타내는 좌표 쌍을 하나 이상 받아 다각형을 그린다.

**예시.**

```css
.badge { clip-path: polygon(0 0, 100% 0, 50% 100%); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/basic-shape/polygon](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/basic-shape/polygon)

### `path()`

**역할.** SVG 경로 모양

SVG 경로 문자열을 받아 모양을 그린다. `offset-path`, `clip-path`, SVG `d`에 쓸 수 있다.

**예시.**

```css
.badge { clip-path: path('M0 0 L10 0 L5 10 Z'); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/basic-shape/path](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/basic-shape/path)

### `shape()`

**역할.** 모양 명령

시작점과 모양 명령의 연속으로 경로를 정의한다. `border-shape`, `clip-path`, `offset-path`에 쓴다.

**예시.**

```css
.badge { clip-path: shape(from 0 0, line to 10px 0, close); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/basic-shape/shape](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/basic-shape/shape)

## Other shape functions

### `ray()`

**역할.** 광선 경로

애니메이션 요소가 따라갈 `offset-path` 선분을 정의한다. 선분은 `offset-position`에서 시작해 지정한 각도 방향으로 뻗는다.

**예시.**

```css
.pin { offset-path: ray(45deg); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/ray](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/ray)

### `superellipse()`

**역할.** 초타원 곡률

타원의 곡률을 정의한다. 모서리 모양을 직접 지정하거나 `<corner-shape-value>` 키워드를 통해 지정할 때 쓴다.

**예시.**

```css
.card { corner-shape: superellipse(2); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/superellipse](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/superellipse)

## Reference functions

### `attr()`

**역할.** 속성 값 읽기

선택된 요소의 속성 값을 가져와 속성 값에 쓴다. `var()`가 사용자 정의 속성을 넣는 방식과 비슷하다. 의사 요소에서는 원래 요소의 속성 값을 돌려준다.

**예시.**

```css
.tip::after { content: attr(data-label); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/attr](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/attr)

### `env()`

**역할.** 환경 변수

사용자 에이전트가 정의한 환경 변수 값을 CSS에 넣는다. `link-parameters`로 갱신하는 외부 SVG의 동적 값에도 쓸 수 있다.

**예시.**

```css
.page { padding-top: env(safe-area-inset-top); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/env](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/env)

### `if()`

**역할.** 조건 값

조건 검사 결과에 따라 속성에 다른 값을 정하게 한다. 검사는 스타일 쿼리, 미디어 쿼리, 기능 쿼리를 바탕으로 할 수 있다.

**예시.**

```css
.card { color: if(style(--scheme: dark): white; else: navy); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/if](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/if)

### `url()`

**역할.** 자원 주소

파일을 포함한다. 매개변수는 절대 URL, 상대 URL, blob URL, data URL이다. 속성에 따라 이미지, 글꼴, 스타일시트를 가리킬 수 있다.

**예시.**

```css
.hero { background-image: url("photo.png"); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/url_function](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/url_function)

### `var()`

**역할.** 사용자 정의 속성 읽기

사용자 정의 속성, 즉 CSS 변수의 값을 다른 속성 값의 일부 자리에 넣는다.

**예시.**

```css
.btn { color: var(--brand); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/var](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/var)

## Grid functions

### `fit-content()`

**역할.** 맞춤 크기 제한

주어진 크기를 사용 가능한 크기에 맞춰 제한한다. 식은 `min(maximum size, max(minimum size, argument))`다.

**예시.**

```css
.grid { grid-template-columns: fit-content(12rem) 1fr; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/fit-content_function](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/fit-content_function)

### `minmax()`

**역할.** 그리드 크기 범위

최솟값 이상, 최댓값 이하의 크기 범위를 정의한다. CSS 그리드에 쓴다.

**예시.**

```css
.grid { grid-template-columns: minmax(8rem, 1fr); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/minmax](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/minmax)

### `repeat()`

**역할.** 트랙 반복

트랙 목록이나 규칙 선 목록의 반복 조각을 나타낸다. 열, 행, 간격 장식의 반복 패턴을 짧게 적게 한다.

**예시.**

```css
.grid { grid-template-columns: repeat(3, 1fr); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/repeat](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/repeat)

## Font functions

### `stylistic()`

**역할.** 스타일 대체 글자

개별 글자의 스타일 대체를 켠다. 매개변수는 숫자에 대응된 글꼴별 이름이다. OpenType `salt`에 해당한다.

**예시.**

```css
.title { font-variant-alternates: stylistic(alt); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-alternates#stylistic](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-alternates#stylistic)

### `styleset()`

**역할.** 스타일 세트

글자 집합의 스타일 대체를 켠다. OpenType `ssXY`에 해당한다.

**예시.**

```css
.title { font-variant-alternates: styleset(nice); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-alternates#styleset](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-alternates#styleset)

### `character-variant()`

**역할.** 글자 변형

특정 글자의 스타일 대체를 켠다. `styleset()`과 비슷하지만, 글자 집합 전체에 맞는 글리프를 만들지는 않는다.

**예시.**

```css
.title { font-variant-alternates: character-variant(alt); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-alternates#character-variant](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-alternates#character-variant)

### `swash()`

**역할.** 스와시 글리프

스와시 글리프를 켠다. OpenType `swsh`와 `cswh`에 해당한다.

**예시.**

```css
.title { font-variant-alternates: swash(fancy); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-alternates#swash](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-alternates#swash)

### `ornaments()`

**역할.** 장식 글리프

꽃무늬 같은 장식 글리프를 켠다. OpenType `ornm`에 해당한다.

**예시.**

```css
.title { font-variant-alternates: ornaments(dingbat); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-alternates#ornaments](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-alternates#ornaments)

### `annotation()`

**역할.** 주석 글리프

동그라미 숫자나 뒤집힌 글자 같은 주석 글리프를 켠다.

**예시.**

```css
.title { font-variant-alternates: annotation(circled); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-alternates#annotation](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-alternates#annotation)

## Easing functions

### `linear()`

**역할.** 선형 가속

점 사이를 고르게 진행하는 전환 곡선을 만든다. 처음부터 끝까지 일정한 속도로 보간한다.

**예시.**

```css
.btn { transition-timing-function: linear(0, 0.5, 1); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function/linear](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function/linear)

### `cubic-bezier()`

**역할.** 베지에 가속

3차 베지에 곡선으로 부드러운 전환을 만든다. 보간의 시작과 끝을 완만하게 할 수 있다.

**예시.**

```css
.btn { transition-timing-function: cubic-bezier(0.2, 0, 0, 1); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function/cubic-bezier](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function/cubic-bezier)

### `steps()`

**역할.** 단계 가속

입력 시간을 같은 길이의 구간 여러 개로 나누는 전환을 정의한다. 계단 함수라고도 한다.

**예시.**

```css
.btn { transition-timing-function: steps(4, end); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function/steps](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function/steps)

## Animation functions

### `scroll()`

**역할.** 스크롤 타임라인 함수

`animation-timeline`과 함께 이름 없는 스크롤 진행 타임라인을 만든다. 스크롤러와 축을 정의한다.

**예시.**

```css
.card { animation-timeline: scroll(); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline/scroll](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline/scroll)

### `view()`

**역할.** 뷰 타임라인 함수

`animation-timeline`과 함께, 요소가 가장 가까운 스크롤 컨테이너 안에 보이는지에 따른 이름 없는 뷰 진행 타임라인을 만든다.

**예시.**

```css
.card { animation-timeline: view(); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline/view](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline/view)

## Anchor positioning functions

### `anchor()`

**역할.** 앵커 가장자리 위치

앵커에 맞춰 배치된 요소의 인셋 값 안에서, 연결된 앵커 요소 가장자리의 위치를 기준으로 한 길이를 돌려준다.

**예시.**

```css
.tip { top: anchor(bottom); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/anchor](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/anchor)

### `anchor-size()`

**역할.** 앵커 크기

앵커 요소의 지정한 변의 길이를 돌려준다. 앵커에 맞춰 배치된 요소의 크기, 인셋, 여백 값 안에서만 유효하다.

**예시.**

```css
.tip { width: anchor-size(width); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/anchor-size](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/anchor-size)

## Tree counting functions

### `sibling-index()`

**역할.** 형제 순번

부모 안의 형제 요소 가운데 현재 요소의 위치를 정수로 돌려준다. 첫 자식은 1이다.

**예시.**

```css
.item { order: sibling-index(); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/sibling-index](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/sibling-index)

### `sibling-count()`

**역할.** 형제 수

함수를 쓴 요소의 형제 DOM 요소 수를 정수로 돌려준다. 자기 자신도 포함한다.

**예시.**

```css
.item { width: calc(100% / sibling-count()); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/sibling-count](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/sibling-count)

## Alphabetical index of functions에만 있는 함수

### `-moz-image-rect()`

**역할.** 이미지 일부 배경

더 큰 이미지의 일부를 배경으로 쓰게 한다. Firefox 확장이다.

MDN 표시: deprecated, nonstandard.

**예시.**

```css
.icon { background-image: -moz-image-rect(url(sheet.png), 0, 16, 16, 0); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/-moz-image-rect](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/-moz-image-rect)

### `layer()`

**역할.** 가져온 스타일 레이어

`@import`와 함께 가져온 자원을 이름 있는 별도 캐스케이드 레이어에 넣는다.

**예시.**

```css
@import url("theme.css") layer(theme);
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@import/layer_function](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@import/layer_function)

### `palette-mix()`

**역할.** 글꼴 팔레트 혼합

두 `font-palette` 값을 지정한 비율과 색 보간 방법으로 섞어 새 팔레트 값을 만든다.

MDN 표시: experimental.

**예시.**

```css
.title { font-palette: palette-mix(in lch, normal, dark); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-palette/palette-mix](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-palette/palette-mix)

### `type()`

**역할.** 데이터 타입 지정

특정 데이터 타입을 지정하게 한다. MDN은 이 함수를 쓰는 CSS 기능을 이어서 설명한다.

MDN 표시: experimental.

**예시.**

```css
@property --n { syntax: type(<number>); inherits: false; initial-value: 0; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/type](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/type)

## Reference 알파벳 색인에만 있는 함수

### `param()`

**역할.** 연결 매개변수 설정

링크 매개변수를 정한다. `link-parameters` 속성, 외부 자원의 URL 프래그먼트, `url()`의 URL 수정자에 쓸 수 있다.

MDN 표시: experimental.

**예시.**

```css
img { link-parameters: param(--color, red); }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/param](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/param)
