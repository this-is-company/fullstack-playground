# null 안전성과 동등성

확인일: 2027-01-02

공식 출처:

- https://kotlinlang.org/docs/null-safety.html
- https://kotlinlang.org/docs/kotlin-tour-null-safety.html
- https://kotlinlang.org/docs/kotlin-tour-intermediate-null-safety.html
- https://kotlinlang.org/docs/equality.html
- https://kotlinlang.org/docs/basic-syntax.html

[Null safety](https://kotlinlang.org/docs/null-safety.html), 수정 표시 28 August 2025는 null 참조 위험을 줄이려고 null 가능 여부를 타입 시스템에 넣는다고 설명한다. 널이 아닌 변수는 컴파일러가 null을 담지 못하게 한다. 문제는 런타임보다 컴파일 타임에 잡힌다.

Kotlin에서 NPE가 날 수 있는 경우는 문서가 다음으로 한정한다.

- `throw NullPointerException()`을 직접 호출한 경우
- not-null 단언 `!!`를 쓴 경우
- 초기화 중 데이터 불일치. 생성자에서 새는 `this`, 상위 생성자가 아직 초기화되지 않은 하위 상태를 쓰는 open 멤버를 호출한 경우
- Java 상호 운용. 플랫폼 타입의 null, 제네릭에 Java가 null을 넣는 경우 등

초기화되지 않은 `lateinit` 프로퍼티를 읽으면 `UninitializedPropertyAccessException`이 난다.

## nullable 타입

`String`에는 null을 넣을 수 없다. null을 허용하려면 `String?`처럼 타입 뒤에 `?`를 붙인다. nullable 값의 멤버는 바로 읽을 수 없다. 초급 투어의 수정 표시는 22 December 2026이다.

값을 쓰려면 다음을 쓴다.

- `if (b != null)`로 검사한다. 검사 뒤에는 스마트 캐스트로 널이 아닌 타입처럼 쓴다. 검사와 사용 사이에 값이 바뀔 수 있으면 스마트 캐스트가 안 될 수 있다.
- 안전 호출 `b?.length`. `b`가 null이면 결과는 null이다. `?.`를 이어 붙일 수 있다.
- Elvis 연산자 `?:`. 왼쪽이 null이면 오른쪽을 쓴다. 오른쪽에서 `return`이나 `throw`를 쓸 수 있다.
- `!!`는 null이면 NPE를 던지고, 아니면 널이 아닌 값으로 본다. 문서가 NPE의 원인으로 꼽는 연산이다.
- 안전 캐스트 `as?`. 타입이 맞지 않으면 null이다.
- nullable 컬렉션은 `filterNotNull()`로 null을 걸러 낸다.

```kotlin
val length = nullable?.length ?: 0
val mapped = nullable?.let { it.length }
```

`let`은 값이 null이 아닐 때만 람다를 실행하는 데 자주 쓴다.

중급 투어의 null 안전성 장은 스마트 캐스트와 안전 캐스트를 다시 다룬다. 수정 표시는 22 December 2026이다.

기본 문법 페이지의 null 검사 예는 [03-basic-syntax.md](03-basic-syntax.md)에 적었다.

## 동등성

[Equality](https://kotlinlang.org/docs/equality.html), 수정 표시 29 September 2026은 두 가지 동등성을 구분한다.

- 구조 동등 `==`와 `!=`. `a?.equals(b) ?: (b === null)`로 번역된다. null끼리의 `==`는 참이다.
- 참조 동등 `===`와 `!==`. 같은 객체를 가리키는지 본다.

부동소수점의 `==`는 IEEE 754 규칙을 따른다. `NaN`은 자기 자신과 같지 않고, `0.0`과 `-0.0`은 같다. 배열의 `==`는 참조를 비교한다. 내용 비교는 `contentEquals()` 또는 `contentDeepEquals()`를 쓴다.

데이터 클래스의 `==`는 생성된 `equals()`를 쓴다. 일반 클래스는 `equals()`를 직접 정의하지 않으면 기본적으로 참조 동등에 가깝게 동작한다. `equals()`를 정의하면 `hashCode()`도 함께 맞춘다.

## 이 노트에서 펼치지 않은 공식 페이지

- null 안전성 페이지의 모든 스마트 캐스트 제한 예
- Java 플랫폼 타입의 세부. [17-java-interop.md](17-java-interop.md)에 요지를 적었다
- 부동소수점 비교의 전체 규칙 표
