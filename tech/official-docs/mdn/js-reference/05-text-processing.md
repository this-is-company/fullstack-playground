# 텍스트 처리

MDN JavaScript reference의 내장 객체 묶음이다. 객체 이름과, 그 객체 페이지가 나열한 속성·메서드를 적는다.

목록으로 돌아가기: [00-index.md](00-index.md)

## `String` — 문자열

문자열을 만들고 다루는 생성자다.

**예시.**

```js
"MDN".toUpperCase();
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String)

이 객체 페이지가 나열한 멤버: 55

#### 생성자

### `String()` — 생성자

String 객체를 만든다. 함수로 호출하면 문자열 원시 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/String](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/String)

#### 정적 메서드

### `String.fromCharCode()` — 정적 메서드

지정한 유니코드 값들로 문자열을 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/fromCharCode](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/fromCharCode)

### `String.fromCodePoint()` — 정적 메서드

지정한 코드 포인트들로 문자열을 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/fromCodePoint](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/fromCodePoint)

### `String.raw()` — 정적 메서드

원시 템플릿 문자열에서 문자열을 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/raw](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/raw)

#### 인스턴스 속성

### `String.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다. String 인스턴스의 초기값은 String이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `length` — 인스턴스 속성

문자열의 길이를 나타낸다. 읽기 전용이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/length](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/length)

#### 인스턴스 메서드

### `String.prototype.at()` — 인스턴스 메서드

지정 인덱스의 문자(UTF-16 코드 단위 하나)를 반환한다. 음수는 끝에서부터 센다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/at](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/at)

### `String.prototype.charAt()` — 인스턴스 메서드

지정 인덱스의 문자(UTF-16 코드 단위 하나)를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/charAt](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/charAt)

### `String.prototype.charCodeAt()` — 인스턴스 메서드

지정 인덱스의 UTF-16 코드 단위 값을 숫자로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/charCodeAt](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/charCodeAt)

### `String.prototype.codePointAt()` — 인스턴스 메서드

지정 위치에서 시작하는 코드 포인트 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/codePointAt](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/codePointAt)

### `String.prototype.concat()` — 인스턴스 메서드

둘 이상의 문자열을 이어 새 문자열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/concat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/concat)

### `String.prototype.endsWith()` — 인스턴스 메서드

문자열이 주어진 문자열로 끝나는지 판별한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/endsWith](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/endsWith)

### `String.prototype.includes()` — 인스턴스 메서드

문자열이 주어진 문자열을 포함하는지 판별한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes)

### `String.prototype.indexOf()` — 인스턴스 메서드

찾는 값이 처음 나타나는 인덱스를 반환한다. 없으면 -1이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/indexOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/indexOf)

### `String.prototype.isWellFormed()` — 인스턴스 메서드

짝 없는 서로게이트가 있는지 나타내는 불리언을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/isWellFormed](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/isWellFormed)

### `String.prototype.lastIndexOf()` — 인스턴스 메서드

찾는 값이 마지막으로 나타나는 인덱스를 반환한다. 없으면 -1이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/lastIndexOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/lastIndexOf)

### `String.prototype.localeCompare()` — 인스턴스 메서드

정렬 순서에서 이 문자열이 앞인지, 뒤인지, 같은지를 숫자로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/localeCompare](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/localeCompare)

### `String.prototype.match()` — 인스턴스 메서드

정규 표현식을 문자열에 맞춰 본다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/match](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/match)

### `String.prototype.matchAll()` — 인스턴스 메서드

정규 표현식의 모든 일치를 이터레이터로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/matchAll](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/matchAll)

### `String.prototype.normalize()` — 인스턴스 메서드

문자열의 유니코드 정규화 형태를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/normalize](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/normalize)

### `String.prototype.padEnd()` — 인스턴스 메서드

목표 길이가 될 때까지 뒤를 채운 새 문자열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/padEnd](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/padEnd)

### `String.prototype.padStart()` — 인스턴스 메서드

목표 길이가 될 때까지 앞을 채운 새 문자열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/padStart](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/padStart)

### `String.prototype.repeat()` — 인스턴스 메서드

문자열을 지정한 횟수만큼 반복한 새 문자열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/repeat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/repeat)

### `String.prototype.replace()` — 인스턴스 메서드

처음 맞는 부분을 바꾼다. 찾을 값은 문자열이나 정규 표현식일 수 있다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace)

### `String.prototype.replaceAll()` — 인스턴스 메서드

맞는 부분을 모두 바꾼다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replaceAll](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replaceAll)

### `String.prototype.search()` — 인스턴스 메서드

정규 표현식이 문자열에서 맞는 위치를 찾는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/search](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/search)

### `String.prototype.slice()` — 인스턴스 메서드

문자열의 한 구간을 잘라 새 문자열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/slice](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/slice)

### `String.prototype.split()` — 인스턴스 메서드

구분 문자열이 나타나는 곳에서 나눠 문자열 배열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split)

### `String.prototype.startsWith()` — 인스턴스 메서드

문자열이 주어진 문자열로 시작하는지 판별한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/startsWith](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/startsWith)

### `String.prototype.substr()` — 인스턴스 메서드 · 폐기

시작 인덱스부터 지정한 글자 수만큼의 부분을 반환한다. 폐기되었다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/substr](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/substr)

### `String.prototype.substring()` — 인스턴스 메서드

지정한 인덱스 사이의 문자를 담은 새 문자열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/substring](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/substring)

### `String.prototype.toLocaleLowerCase()` — 인스턴스 메서드

로캘 규칙에 따라 소문자로 바꾼다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toLocaleLowerCase](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toLocaleLowerCase)

### `String.prototype.toLocaleUpperCase()` — 인스턴스 메서드

로캘 규칙에 따라 대문자로 바꾼다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toLocaleUpperCase](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toLocaleUpperCase)

### `String.prototype.toLowerCase()` — 인스턴스 메서드

문자열을 소문자로 바꾼 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toLowerCase](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toLowerCase)

### `String.prototype.toString()` — 인스턴스 메서드

이 값을 나타내는 문자열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toString)

### `String.prototype.toUpperCase()` — 인스턴스 메서드

문자열을 대문자로 바꾼 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toUpperCase](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toUpperCase)

### `String.prototype.toWellFormed()` — 인스턴스 메서드

짝 없는 서로게이트를 U+FFFD로 바꾼 문자열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toWellFormed](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toWellFormed)

### `String.prototype.trim()` — 인스턴스 메서드

앞뒤 공백을 제거한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim)

### `String.prototype.trimEnd()` — 인스턴스 메서드

뒤쪽 공백을 제거한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trimEnd](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trimEnd)

### `String.prototype.trimStart()` — 인스턴스 메서드

앞쪽 공백을 제거한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trimStart](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trimStart)

### `String.prototype.valueOf()` — 인스턴스 메서드

문자열의 원시 값을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/valueOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/valueOf)

### `String.prototype[Symbol.iterator]()` — 인스턴스 메서드

코드 포인트 단위로 문자열을 순회하는 이터레이터를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/Symbol.iterator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/Symbol.iterator)

### `String.prototype.anchor()` — 인스턴스 메서드 · 폐기

문자열을 앵커 HTML로 감싼다. 폐기되었다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/anchor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/anchor)

### `String.prototype.big()` — 인스턴스 메서드 · 폐기

문자열을 big HTML로 감싼다. 폐기되었다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/big](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/big)

### `String.prototype.blink()` — 인스턴스 메서드 · 폐기

문자열을 blink HTML로 감싼다. 폐기되었다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/blink](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/blink)

### `String.prototype.bold()` — 인스턴스 메서드 · 폐기

문자열을 b HTML로 감싼다. 폐기되었다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/bold](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/bold)

### `String.prototype.fixed()` — 인스턴스 메서드 · 폐기

문자열을 tt HTML로 감싼다. 폐기되었다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/fixed](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/fixed)

### `String.prototype.fontcolor()` — 인스턴스 메서드 · 폐기

문자열을 font color HTML로 감싼다. 폐기되었다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/fontcolor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/fontcolor)

### `String.prototype.fontsize()` — 인스턴스 메서드 · 폐기

문자열을 font size HTML로 감싼다. 폐기되었다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/fontsize](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/fontsize)

### `String.prototype.italics()` — 인스턴스 메서드 · 폐기

문자열을 i HTML로 감싼다. 폐기되었다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/italics](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/italics)

### `String.prototype.link()` — 인스턴스 메서드 · 폐기

문자열을 링크 HTML로 감싼다. 폐기되었다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/link](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/link)

### `String.prototype.small()` — 인스턴스 메서드 · 폐기

문자열을 small HTML로 감싼다. 폐기되었다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/small](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/small)

### `String.prototype.strike()` — 인스턴스 메서드 · 폐기

문자열을 strike HTML로 감싼다. 폐기되었다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/strike](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/strike)

### `String.prototype.sub()` — 인스턴스 메서드 · 폐기

문자열을 sub HTML로 감싼다. 폐기되었다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/sub](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/sub)

### `String.prototype.sup()` — 인스턴스 메서드 · 폐기

문자열을 sup HTML로 감싼다. 폐기되었다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/sup](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/sup)

## `RegExp` — 정규 표현식

문자열 패턴을 만들고 맞추는 생성자다.

**예시.**

```js
/mdn/i.test("MDN");
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp)

이 객체 페이지가 나열한 멤버: 30

#### 생성자

### `RegExp()` — 생성자

새 RegExp 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/RegExp](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/RegExp)

#### 정적 속성

### `RegExp.$1, …, RegExp.$9` — 정적 속성 · 폐기

괄호로 잡은 부분 일치를 담는 정적 읽기 전용 속성이다. 폐기되었다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/n](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/n)

### `RegExp.input ($_)` — 정적 속성 · 폐기

정규 표현식이 마지막으로 성공적으로 맞춘 문자열이다. 폐기되었다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/input](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/input)

### `RegExp.lastMatch ($&)` — 정적 속성 · 폐기

마지막으로 일치한 부분 문자열이다. 폐기되었다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/lastMatch](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/lastMatch)

### `RegExp.lastParen ($+)` — 정적 속성 · 폐기

마지막으로 괄호가 잡은 부분 문자열이다. 폐기되었다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/lastParen](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/lastParen)

### `RegExp.leftContext ($`)` — 정적 속성 · 폐기

최근 일치 앞쪽의 부분 문자열이다. 폐기되었다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/leftContext](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/leftContext)

### `RegExp.rightContext ($')` — 정적 속성 · 폐기

최근 일치 뒤쪽의 부분 문자열이다. 폐기되었다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/rightContext](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/rightContext)

### `RegExp[Symbol.species]` — 정적 속성

파생 정규 표현식을 만들 때 쓰는 생성자다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/Symbol.species](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/Symbol.species)

#### 정적 메서드

### `RegExp.escape()` — 정적 메서드

문자열의 정규 표현식 특수 문자를 이스케이프해, 패턴으로 안전하게 쓸 문자열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/escape](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/escape)

#### 인스턴스 속성

### `RegExp.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `RegExp.prototype.dotAll` — 인스턴스 속성

.이 줄바꿈에도 맞는지 여부다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/dotAll](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/dotAll)

### `RegExp.prototype.flags` — 인스턴스 속성

정규 표현식의 플래그를 담은 문자열이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/flags](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/flags)

### `RegExp.prototype.global` — 인스턴스 속성

문자열의 모든 일치를 찾을지, 첫 일치만 찾을지 여부다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/global](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/global)

### `RegExp.prototype.hasIndices` — 인스턴스 속성

잡은 부분 문자열의 시작·끝 인덱스를 결과에 넣을지 여부다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/hasIndices](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/hasIndices)

### `RegExp.prototype.ignoreCase` — 인스턴스 속성

대소문자를 무시하고 맞출지 여부다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/ignoreCase](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/ignoreCase)

### `RegExp.prototype.multiline` — 인스턴스 속성

여러 줄에 걸쳐 찾을지 여부다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/multiline](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/multiline)

### `RegExp.prototype.source` — 인스턴스 속성

패턴의 텍스트다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/source](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/source)

### `RegExp.prototype.sticky` — 인스턴스 속성

현재 위치에서만 맞출지 여부다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/sticky](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/sticky)

### `RegExp.prototype.unicode` — 인스턴스 속성

유니코드 기능을 켰는지 여부다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/unicode](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/unicode)

### `RegExp.prototype.unicodeSets` — 인스턴스 속성

u 모드를 확장한 v 플래그를 켰는지 여부다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/unicodeSets](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/unicodeSets)

### `lastIndex` — 인스턴스 속성

다음 일치를 시작할 인덱스다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/lastIndex](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/lastIndex)

#### 인스턴스 메서드

### `RegExp.prototype.compile()` — 인스턴스 메서드 · 폐기

실행 중에 정규 표현식을 다시 컴파일한다. 폐기되었다. MDN 표시: 폐기.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/compile](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/compile)

### `RegExp.prototype.exec()` — 인스턴스 메서드

문자열에서 일치를 찾아 결과 배열이나 null을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/exec](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/exec)

### `RegExp.prototype.test()` — 인스턴스 메서드

문자열에 일치가 있는지 true 또는 false로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/test](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/test)

### `RegExp.prototype.toString()` — 인스턴스 메서드

정규 표현식을 나타내는 문자열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/toString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/toString)

### `RegExp.prototype[Symbol.match]()` — 인스턴스 메서드

문자열과 맞춰 보고 일치 결과를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/Symbol.match](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/Symbol.match)

### `RegExp.prototype[Symbol.matchAll]()` — 인스턴스 메서드

문자열에 대한 모든 일치를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/Symbol.matchAll](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/Symbol.matchAll)

### `RegExp.prototype[Symbol.replace]()` — 인스턴스 메서드

일치한 부분을 새 문자열로 바꾼다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/Symbol.replace](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/Symbol.replace)

### `RegExp.prototype[Symbol.search]()` — 인스턴스 메서드

일치가 시작되는 인덱스를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/Symbol.search](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/Symbol.search)

### `RegExp.prototype[Symbol.split]()` — 인스턴스 메서드

일치 위치를 기준으로 문자열을 나눠 배열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/Symbol.split](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/Symbol.split)
