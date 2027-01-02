# 람다와 고차 함수

확인일: 2027-01-02

공식 출처:

- https://kotlinlang.org/docs/lambdas.html
- https://kotlinlang.org/docs/inline-functions.html
- https://kotlinlang.org/docs/type-safe-builders.html
- https://kotlinlang.org/docs/using-builders-with-builder-inference.html
- https://kotlinlang.org/docs/context-parameters.html
- https://kotlinlang.org/docs/kotlin-tour-functions.html
- https://kotlinlang.org/docs/kotlin-tour-intermediate-lambdas-receiver.html
- https://kotlinlang.org/docs/fun-interfaces.html

## 고차 함수와 함수 타입

[Higher-order functions and lambdas](https://kotlinlang.org/docs/lambdas.html), 수정 표시 23 November 2026에서 Kotlin 함수는 일급이다. 변수에 담고, 인수로 넘기고, 반환할 수 있다. 고차 함수는 함수를 매개변수로 받거나 함수를 반환한다.

함수 타입은 `(Int, String) -> Boolean`처럼 적는다. 수신자가 있으면 `A.(B) -> C`처럼 적는다. 일시 중단 함수 타입은 `suspend`를 앞에 붙인다. 함수 타입 값은 람다, 익명 함수, 기존 선언에 대한 호출 가능 참조 `::isOdd`, 함수 타입을 구현하는 클래스 인스턴스로 만든다.

```kotlin
fun <T, R> Collection<T>.fold(
    initial: R,
    combine: (acc: R, nextElement: T) -> R
): R { /* ... */ }
```

## 람다와 익명 함수

람다는 `{ a, b -> a + b }`처럼 적는다. 매개변수가 하나이면 `it`으로 가리킬 수 있다. 쓰이지 않는 매개변수는 `_`로 둘 수 있다. 람다의 마지막 식이 반환값이다.

마지막 매개변수가 함수이면 람다를 괄호 밖에 둘 수 있다. 이것이 후행 람다다. 람다가 유일한 인수이면 괄호도 생략할 수 있다.

익명 함수는 `fun(x: Int, y: Int): Int = x + y`처럼 적는다. 람다와 달리 반환 타입을 적을 수 있고, `return`이 익명 함수 자신에서 빠져나온다.

수신자가 있는 함수 리터럴은 람다 또는 익명 함수에 수신 타입을 붙인다. 중급 투어는 이를 DSL에 쓴다고 설명한다. 타입 안전 빌더가 이 기능을 쓴다.

## 인라인 함수

[Inline functions](https://kotlinlang.org/docs/inline-functions.html), 수정 표시 23 June 2025에서 `inline`은 함수와 람다를 호출 지점에 펼치라고 컴파일러에 알린다. 고차 함수의 람다 객체와 호출 비용을 줄일 때 쓴다. `noinline`은 특정 람다를 인라인하지 않게 한다. `crossinline`은 람다가 비지역 `return`을 하지 못하게 한다.

인라인 함수 안의 람다는 기본적으로 비지역 `return`을 할 수 있다. 람다를 다른 곳에 저장하면 비지역 반환이 금지된다.

`reified` 타입 매개변수는 인라인 함수에서만 쓸 수 있다. 런타임에 타입 인수를 알 수 있어 `T::class`나 `is T`를 쓸 수 있다.

## 타입 안전 빌더

[Type-safe builders](https://kotlinlang.org/docs/type-safe-builders.html), 수정 표시 29 September 2026은 수신자가 있는 람다로 HTML 같은 계층 구조를 타입에 맞게 조립하는 방법을 설명한다. 빌더 함수는 수신 객체의 멤버를 람다 안에서 호출하게 한다. `@DslMarker`는 바깥 수신자와 안쪽 수신자를 섞어 쓰지 못하게 범위를 제한한다.

[Using builders with builder type inference](https://kotlinlang.org/docs/using-builders-with-builder-inference.html), 수정 표시 21 July 2026은 빌더 람다의 타입 인수를 빌더 호출만으로 추론하는 경우를 다룬다.

## 컨텍스트 매개변수

[Context parameters](https://kotlinlang.org/docs/context-parameters.html), 수정 표시 29 July 2026은 함수나 프로퍼티가 호출 문맥에서 값을 받게 하는 기능이다. `context(...)`로 선언하고, 호출 지점의 문맥에서 해당하는 값이 채워진다. 수신자와 함께 쓸 수 있다. 확인 시점 문서는 이 기능을 언어 가이드의 함수 쪽에 둔다. 도입 상태와 제한은 해당 페이지의 현재 본문을 따른다.

## SAM 인터페이스

함수형 인터페이스는 추상 메서드가 하나인 인터페이스다. `fun interface`로 선언하면 람다를 그 인터페이스 구현으로 쓸 수 있다. Java의 SAM 변환과 맞춘다. 자세한 내용은 [Functional (SAM) interfaces](https://kotlinlang.org/docs/fun-interfaces.html)에 있다.

## 이 노트에서 펼치지 않은 공식 페이지

- 람다 페이지의 클로저 예 전체와 호출 가능 참조의 모든 형태
- 인라인 프로퍼티, 인라인 클래스와의 관계 세부
- HTML 빌더 예제의 전체 클래스 목록
- 컨텍스트 매개변수 페이지의 실험·안정 표기 변경 이력. 확인일의 현재 페이지를 다시 연다
- SAM 페이지의 Java 상호 운용 예 전체
