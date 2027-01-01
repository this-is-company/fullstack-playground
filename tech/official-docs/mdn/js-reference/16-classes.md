# 클래스

MDN reference 본문의 Classes 목록이다.

목록으로 돌아가기: [00-index.md](00-index.md)

## `constructor` — 생성자 메서드

new로 만든 인스턴스를 초기화하는 특별한 메서드다. 클래스에 하나만 둘 수 있다.

**예시.**

```js
class Note { constructor(label) { this.label = label; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/constructor)

## `extends` — 상속

클래스나 함수를 부모로 하는 자식 클래스를 만든다.

**예시.**

```js
class Child extends Parent {}
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/extends](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/extends)

## `Private elements` — 비공개 요소

#으로 시작하는 필드, 메서드, 접근자다. 클래스 밖에서 읽거나 쓸 수 없다.

**예시.**

```js
class Note { #label = "JS"; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements)

## `Public class fields` — 공개 필드

인스턴스나 생성자에 바로 생기는 공개 속성이다. 쓰기, 열거, 재정의가 가능하다.

**예시.**

```js
class Note { label = "JS"; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Public_class_fields](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Public_class_fields)

## `static` — 정적 멤버

인스턴스가 아니라 클래스 자체에 붙는 메서드, 필드, 접근자를 정의한다.

**예시.**

```js
class Note { static kind = "memo"; }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/static](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/static)

## `Static initialization blocks` — 정적 초기화 블록

클래스를 초기화할 때 실행할 문을 담는다. 비공개 범위에도 접근할 수 있다.

**예시.**

```js
class Note { static { Note.kind = "memo"; } }
```

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Static_initialization_blocks](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Static_initialization_blocks)
