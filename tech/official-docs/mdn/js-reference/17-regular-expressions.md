# 정규 표현식

MDN [Regular expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions) 페이지가 나열한 문법이다. reference 본문 목록에는 버퍼 경계가 빠져 있고, 정규 표현식 인덱스에는 있다.

목록으로 돌아가기: [00-index.md](00-index.md)

## 플래그

정규 표현식 인덱스 페이지가 나열한 플래그다.

### `d` — 일치 인덱스

부분 일치의 시작과 끝 인덱스를 만든다. 대응 속성은 hasIndices다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions)

### `g` — 전역 검색

모든 일치를 찾는다. 대응 속성은 global이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions)

### `i` — 대소문자 무시

대소문자를 가리지 않는다. 대응 속성은 ignoreCase다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions)

### `m` — 여러 줄

^와 $가 문자열 전체가 아니라 각 줄의 시작과 끝에 맞게 한다. 대응 속성은 multiline이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions)

### `s` — dotAll

.이 줄바꿈에도 맞게 한다. 대응 속성은 dotAll이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions)

### `u` — 유니코드

패턴을 유니코드 코드 포인트 열로 다룬다. 대응 속성은 unicode다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions)

### `v` — 유니코드 집합

u 모드를 확장한 유니코드 기능을 켠다. 대응 속성은 unicodeSets다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions)

### `y` — 스티키 검색

대상 문자열의 현재 위치에서 시작하는 일치를 찾는다. 대응 속성은 sticky다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions)

## 문법

## `Backreference: \1, \2` — 역참조

앞에서 잡은 그룹과 같은 문자열에 다시 맞춘다.

**예시.**

```js
/(ab)\1/.test("abab");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Backreference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Backreference)

## `Capturing group: (...)` — 캡처 그룹

부분 패턴에 맞추고 그 결과를 기억한다.

**예시.**

```js
/(ab)/.exec("ab")[1];
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Capturing_group](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Capturing_group)

## `Character class: [...], [^...]` — 문자 클래스

집합 안의 문자, 또는 집합 밖의 문자에 맞춘다. v 플래그에서는 문자열에도 맞출 수 있다.

**예시.**

```js
/[abc]/.test("b");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Character_class](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Character_class)

## `Character class escape: \d, \D, \w, \W, \s, \S` — 문자 클래스 이스케이프

숫자, 단어 문자, 공백처럼 미리 정해진 문자 집합에 맞춘다.

**예시.**

```js
/\d+/.test("12");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Character_class_escape](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Character_class_escape)

## `Character escape: \n, \u{...}` — 문자 이스케이프

줄바꿈이나 코드 포인트처럼 직접 적기 어려운 문자에 맞춘다.

**예시.**

```js
/\n/.test("\n");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Character_escape](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Character_escape)

## `Disjunction: |` — 선택

|로 나눈 대안 중 하나에 맞춘다.

**예시.**

```js
/cat|dog/.test("dog");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Disjunction](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Disjunction)

## `Input boundary assertion: ^, $` — 입력 경계

입력의 시작이나 끝에 있는지 검사한다. m 플래그가 있으면 줄의 시작과 끝도 본다.

**예시.**

```js
/^MDN$/.test("MDN");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Input_boundary_assertion](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Input_boundary_assertion)

## `Literal character: a, b` — 리터럴 문자

적은 문자 하나에 그대로 맞춘다.

**예시.**

```js
/a/.test("a");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Literal_character](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Literal_character)

## `Lookahead assertion: (?=...), (?!...)` — 전방 탐색

현재 위치 뒤에 어떤 패턴이 오는지, 또는 오지 않는지 검사한다. 문자는 소비하지 않는다.

**예시.**

```js
/a(?=b)/.test("ab");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Lookahead_assertion](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Lookahead_assertion)

## `Lookbehind assertion: (?<=...), (?<!...)` — 후방 탐색

현재 위치 앞에 어떤 패턴이 있는지, 또는 없는지 검사한다.

**예시.**

```js
/(?<=\$)\d+/.exec("$12")[0];
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Lookbehind_assertion](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Lookbehind_assertion)

## `Modifier: (?ims-ims:...)` — 플래그 수정

패턴의 일부에서 i, m, s 플래그를 켜거나 끈다.

**예시.**

```js
/(?i:mdn)/.test("MDN");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Modifier](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Modifier)

## `Named backreference: \k<name>` — 이름 있는 역참조

이름 있는 캡처 그룹이 잡은 문자열에 다시 맞춘다.

**예시.**

```js
/(?<x>ab)\k<x>/.test("abab");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Named_backreference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Named_backreference)

## `Named capturing group: (?<name>...)` — 이름 있는 캡처 그룹

부분 패턴을 잡고, 번호 대신 이름으로 결과를 찾게 한다.

**예시.**

```js
/(?<id>\d+)/.exec("12").groups.id;
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Named_capturing_group](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Named_capturing_group)

## `Non-capturing group: (?:...)` — 비캡처 그룹

부분 패턴에 맞추되 결과를 따로 기억하지 않는다.

**예시.**

```js
/(?:ab)+/.test("abab");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Non-capturing_group](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Non-capturing_group)

## `Quantifier: *, +, ?, {n}, {n,}, {n,m}` — 수량자

바로 앞 원자를 지정한 횟수만큼 반복해 맞춘다.

**예시.**

```js
/a{2,3}/.test("aa");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Quantifier](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Quantifier)

## `Unicode character class escape: \p{...}, \P{...}` — 유니코드 속성 이스케이프

유니코드 속성으로 지정한 문자 집합에 맞춘다. v 플래그에서는 문자열에도 맞출 수 있다.

**예시.**

```js
/\p{Letter}/u.test("한");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Unicode_character_class_escape](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Unicode_character_class_escape)

## `Wildcard: .` — 와일드카드

줄 종료 문자를 제외한 아무 문자에 맞춘다. s 플래그가 있으면 줄바꿈에도 맞춘다.

**예시.**

```js
/a.c/.test("abc");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Wildcard](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Wildcard)

## `Word boundary assertion: \b, \B` — 단어 경계

현재 위치가 단어 경계인지, 또는 아닌지를 검사한다.

**예시.**

```js
/\bMDN\b/.test("MDN");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Word_boundary_assertion](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Word_boundary_assertion)

## `Buffer boundary assertion: \A, \z, \Z` — 버퍼 경계

m 플래그와 상관없이, 문자열 전체의 시작이나 끝에 있는지 검사한다. \Z는 끝의 줄바꿈도 허용한다. MDN은 실험 기능으로 표시한다.

**예시.**

```js
/\Aabc\z/.test("abc");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Buffer_boundary_assertion](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Buffer_boundary_assertion)
