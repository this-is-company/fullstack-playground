# 데이터 클래스와 특수 클래스

확인일: 2027-01-02

공식 출처:

- https://kotlinlang.org/docs/data-classes.html
- https://kotlinlang.org/docs/sealed-classes.html
- https://kotlinlang.org/docs/enum-classes.html
- https://kotlinlang.org/docs/object-declarations.html
- https://kotlinlang.org/docs/nested-classes.html
- https://kotlinlang.org/docs/inline-classes.html
- https://kotlinlang.org/docs/fun-interfaces.html
- https://kotlinlang.org/docs/kotlin-tour-classes.html
- https://kotlinlang.org/docs/kotlin-tour-intermediate-objects.html
- https://kotlinlang.org/docs/kotlin-tour-intermediate-open-special-classes.html

## 데이터 클래스

[Data classes](https://kotlinlang.org/docs/data-classes.html), 수정 표시 14 December 2026에서 데이터 클래스는 가진 데이터로 인스턴스를 다룬다. 사용자 프로필, UI의 점·크기·색, 명령이나 이벤트, 몫과 나머지처럼 값이 둘 이상인 결과에 쓴다. 일반 클래스와 달리 인스턴스의 정체보다 데이터가 같으면 같은 값으로 본다.

데이터 클래스는 객체다. 변수는 인스턴스에 대한 참조를 담는다. 스택/힙 할당을 보장하지 않으며, 구조체나 값 타입이 아니다. 값 하나를 감싸 객체 없이 다루려면 인라인 값 클래스를 본다.

```kotlin
data class User(val name: String, val age: Int)
```

요구 사항은 다음과 같다.

- 기본 생성자에 매개변수가 하나 이상 있어야 한다.
- 기본 생성자 매개변수는 모두 `val` 또는 `var`여야 한다.
- 데이터 클래스는 항상 final이라 상속할 수 없다.
- `componentN()`과 `copy()`는 직접 구현할 수 없다. `equals()`, `hashCode()`, `toString()`은 직접 써서 생성된 함수를 바꿀 수 있다.

생성되는 함수는 `equals()`/`hashCode()`, `toString()`, `componentN()`, `copy()`다. `copy()`는 일부 프로퍼티만 바꾼 새 인스턴스를 만든다. 본문에만 선언한 프로퍼티는 생성된 함수에 들어가지 않는다. 구조 분해는 `componentN()`을 쓴다.

데이터 클래스는 다른 클래스를 상속하거나 인터페이스를 구현할 수 있다. sealed 계층의 하위 데이터 클래스로도 쓴다.

## 봉인 클래스와 인터페이스

[Sealed classes and interfaces](https://kotlinlang.org/docs/sealed-classes.html), 수정 표시 12 October 2026에서 봉인 계층은 직접 하위 클래스가 컴파일 시점에 모두 알려지게 한다. 봉인 클래스가 정의된 모듈과 패키지 밖에서는 다른 하위 클래스를 만들 수 없다. 봉인 인터페이스도 모듈이 컴파일된 뒤에는 새 구현을 만들 수 없다.

`when`과 함께 쓰면 가능한 하위를 모두 다룰 수 있다. 상속을 제한하고, 상태나 닫힌 API를 타입으로 안전하게 나눌 때 쓴다. Java 15의 sealed/`permits`와 비슷한 개념이라고 문서가 적는다.

```kotlin
sealed interface Error
sealed class IOError : Error
class FileReadError : IOError()
class DatabaseError : IOError()
```

봉인 클래스의 생성자는 기본이 `protected`다. 하위는 같은 패키지 또는 모듈 안에 둔다. `when`이 모든 하위를 덮으면 `else`가 필요 없다.

## 열거 클래스

[Enum classes](https://kotlinlang.org/docs/enum-classes.html), 수정 표시 08 September 2026에서 `enum class`는 상수 집합을 정의한다. 각 상수는 객체다. 생성자 매개변수를 가질 수 있고, 멤버와 인터페이스 구현도 가능하다. `when`으로 모든 상수를 다루면 `else`를 생략할 수 있다.

상수는 `name`, `ordinal`을 가진다. `entries`로 상수 목록을 얻는다. 익명 클래스로 상수마다 다른 동작을 줄 수 있다.

## 객체 선언과 식

[Object declarations and expressions](https://kotlinlang.org/docs/object-declarations.html), 수정 표시 20 October 2026에서 `object` 선언은 클래스와 그 인스턴스를 한 번에 만든다. 싱글턴이다. 첫 접근 때 초기화되며, 스레드 안전하게 이뤄진다. 상위 클래스와 인터페이스를 가질 수 있다.

companion object는 클래스 안에 두는 객체다. 멤버는 클래스 이름으로 부른다. 클래스마다 companion object는 하나다. 이름을 줄 수 있고, 인터페이스를 구현할 수 있다. Java에서는 `@JvmStatic`을 붙여 정적 멤버처럼 보이게 할 수 있다.

객체 식은 이름 없는 객체를 만든다. Java의 익명 클래스처럼, 인터페이스나 클래스의 일회 구현에 쓴다. 객체 식은 바깥 범위의 변수를 바꿀 수 있다. Java와 달리 final로 제한되지 않는다.

## 중첩 클래스와 내부 클래스

[Nested and inner classes](https://kotlinlang.org/docs/nested-classes.html), 수정 표시 25 September 2024에서 클래스 안의 클래스는 기본이 중첩 클래스다. 바깥 인스턴스를 갖지 않는다. `Outer.Nested()`로 만든다. `inner`를 붙이면 내부 클래스가 되고, 바깥 인스턴스를 참조한다. 내부 클래스 인스턴스는 바깥 인스턴스에서 `outer.Inner()`로 만든다.

익명 내부 클래스는 객체 식으로 만든다.

## 인라인 값 클래스

[Inline value classes](https://kotlinlang.org/docs/inline-classes.html), 수정 표시 12 August 2026에서 `@JvmInline value class Password(val value: String)`는 값 하나를 감싼다. 가능하면 런타임에 감싼 값으로 표현되어 할당을 줄인다. 기본 생성자에 읽기 전용 프로퍼티가 정확히 하나 있어야 한다. 인터페이스를 구현할 수 있다. 박싱이 필요한 경우, 예를 들어 인터페이스 타입으로 쓸 때는 객체가 생긴다.

## 함수형 인터페이스

[Functional (SAM) interfaces](https://kotlinlang.org/docs/fun-interfaces.html), 수정 표시 29 October 2026에서 `fun interface`는 추상 메서드가 하나인 인터페이스다. 람다로 구현을 넘길 수 있다. Java 메서드가 SAM 인터페이스를 받으면 Kotlin 람다를 넘길 수 있다.

## 이 노트에서 펼치지 않은 공식 페이지

- 데이터 클래스의 상속·복사 세부 예 전체
- 봉인 클래스 사용 사례 절의 상태 관리 예 전체
- 열거 클래스의 익명 클래스와 `valueOf` 예
- 인라인 값 클래스의 이름 맹글링과 Java 호출 규칙 세부
- 객체 식과 선언의 Java 상호 운용 세부
