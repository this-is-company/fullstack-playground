# 클래스, 상속, 인터페이스

확인일: 2027-01-02

공식 출처:

- https://kotlinlang.org/docs/classes.html
- https://kotlinlang.org/docs/kotlin-tour-classes.html
- https://kotlinlang.org/docs/inheritance.html
- https://kotlinlang.org/docs/interfaces.html
- https://kotlinlang.org/docs/delegation.html
- https://kotlinlang.org/docs/visibility-modifiers.html
- https://kotlinlang.org/docs/kotlin-tour-intermediate-classes-interfaces.html

[Classes](https://kotlinlang.org/docs/classes.html), 수정 표시 17 December 2026은 클래스를 만들기 전에 데이터를 담을 데이터 클래스, 새 클래스 대신 확장을 고려하라고 한다. 클래스는 프로퍼티로 데이터를, 멤버 함수로 동작을 묶는다. 인스턴스는 생성자로 만든다. Kotlin에는 `new`가 없다.

클래스 선언은 헤더와 본문으로 나뉜다. 헤더에는 `class`, 이름, 타입 매개변수, 선택적인 기본 생성자가 있다. 본문에는 보조 생성자, 초기화 블록, 함수, 프로퍼티, 중첩·내부 클래스, 객체 선언이 있다. 본문이 없으면 중괄호를 생략할 수 있다.

```kotlin
class Person(val name: String, var age: Int)
```

## 인스턴스와 상태

인스턴스는 `Person()` 또는 `Person("Joe")`처럼 만든다. 기본값이 있으면 인수 없이 만들 수 있다. `val` 변수에 담아도 가리키는 객체의 `var` 프로퍼티는 바뀔 수 있다. `val`은 변수 재대입을 막고, 객체 자체를 불변으로 만들지는 않는다.

인스턴스의 상태는 백킹 필드가 있는 프로퍼티 값이다. 멤버 함수와 커스텀 접근자는 그 상태를 읽고 고친다. `val` 프로퍼티는 멤버 함수가 다시 대입할 수 없다. 인스턴스마다 상태가 따로 있다.

## 생성자와 초기화

기본 생성자는 클래스 헤더에 둔다. 애너테이션이나 가시성이 없으면 `constructor`를 생략할 수 있다. 매개변수 앞에 `val`이나 `var`를 붙이면 프로퍼티가 되고, 붙이지 않으면 본문에서만 쓰는 매개변수가 된다. 기본값을 줄 수 있다.

초기화 블록은 `init { }`이다. 기본 생성자가 실행될 때 돈다. 여러 개를 둘 수 있고, 프로퍼티 초기화와 함께 본문에 적힌 순서로 실행된다. 데이터 검증에 `require`를 쓰는 예가 문서에 있다.

보조 생성자는 본문에 `constructor`로 선언한다. 기본 생성자가 있으면 모든 보조 생성자는 직접 또는 다른 보조 생성자를 거쳐 기본 생성자에 위임해야 한다. 위임은 `: this(...)`로 적는다. 초기화 블록은 보조 생성자 본문보다 먼저 실행된다.

생성자를 하나도 선언하지 않으면 매개변수 없는 기본 생성자가 생긴다. 공개 생성자를 원하지 않으면 `private constructor()`를 선언한다. JVM에서는 기본 생성자의 모든 매개변수에 기본값이 있으면, 그 기본값을 쓰는 매개변수 없는 생성자가 암묵적으로 생긴다. Jackson이나 Spring Data JPA처럼 매개변수 없는 생성자로 인스턴스를 만드는 라이브러리와 맞추기 쉽다.

## 상속과 추상 클래스

파생 클래스에 기본 생성자가 있으면 그 자리에서 기반 클래스를 초기화해야 한다. 기본 생성자가 없으면 각 보조 생성자가 `super(...)`로 기반을 초기화하거나, 그렇게 하는 다른 생성자에 위임한다.

추상 클래스는 `abstract`로 선언하며 직접 인스턴스를 만들 수 없다. 추상 멤버는 구현이 없고, 하위 클래스가 `override`로 구현한다. 추상 클래스와 추상 멤버는 기본으로 상속·오버라이드가 되므로 `open`이 필요 없다. 추상 클래스에도 생성자가 있을 수 있다.

companion object는 클래스 이름만으로 멤버를 부르게 한다. 팩토리 함수처럼 인스턴스 없이 쓰지만 클래스와 논리적으로 묶인 함수에 쓴다.

## open과 오버라이드

[Inheritance](https://kotlinlang.org/docs/inheritance.html), 수정 표시 24 November 2026에서 모든 클래스의 공통 상위는 `Any`다. `Any`는 `equals()`, `hashCode()`, `toString()`을 가진다. 클래스는 기본이 final이다. 상속하려면 `open`을 붙인다. 멤버도 기본이 final이고, 오버라이드하려면 `open`이 필요하다.

```kotlin
open class Person(val name: String) {
    open fun introduce() {
        println("Hello, my name is $name.")
    }
}

class Student(name: String, val school: String) : Person(name) {
    override fun introduce() {
        println("Hi, I'm $name, and I study at $school.")
    }
}
```

오버라이드한 멤버도 기본으로 open이다. 더 이상 오버라이드하지 못하게 하려면 `final`을 붙인다. `super`로 상위 구현을 부를 수 있다. 프로퍼티도 오버라이드할 수 있다. `val`을 `var`로 오버라이드할 수는 있지만, 그 반대는 안 된다.

파생 클래스 초기화 순서는 기반 초기화가 먼저다. 기반 생성자가 open 멤버를 호출하면, 파생 쪽 상태가 아직 초기화되지 않았을 수 있다.

## 인터페이스와 위임

[Interfaces](https://kotlinlang.org/docs/interfaces.html), 수정 표시 23 June 2025에서 인터페이스는 `interface`로 선언한다. 추상 메서드와 구현이 있는 메서드를 둘 수 있다. 프로퍼티도 둘 수 있지만, 백킹 필드는 가질 수 없다. 클래스는 여러 인터페이스를 구현할 수 있다. 구현은 콜론 뒤에 적고, 필요하면 `override`한다.

인터페이스끼리도 상속할 수 있다. 두 상위가 같은 시그니처의 구현을 가지면, 하위는 `override`하고 `super<A>.foo()`처럼 어느 상위를 부를지 고른다.

[Delegation](https://kotlinlang.org/docs/delegation.html), 수정 표시 10 September 2026은 인터페이스 구현을 다른 객체에 `by`로 맡긴다. 상속 대신 구성을 쓸 때 쓴다.

```kotlin
interface Base {
    fun print()
}

class BaseImpl(val x: Int) : Base {
    override fun print() { print(x) }
}

class Derived(b: Base) : Base by b
```

## 가시성

[Visibility modifiers](https://kotlinlang.org/docs/visibility-modifiers.html), 수정 표시 13 November 2025의 수정자는 `private`, `protected`, `internal`, `public`이다. 기본은 `public`이다. getter는 프로퍼티와 같은 가시성을 가진다.

최상위 선언에서 `private`은 그 파일 안에서만, `internal`은 같은 모듈 안에서 보인다. `protected`는 최상위에 쓸 수 없다. 클래스 멤버의 `private`은 그 클래스 안, `protected`는 그 클래스와 하위 클래스에서 보인다. 모듈은 함께 컴파일되는 Kotlin 단위다. 예를 들어 IntelliJ 모듈, Maven 프로젝트, Gradle 소스 세트다.

## 이 노트에서 펼치지 않은 공식 페이지

- 상속 페이지의 오버라이드 규칙 예 전체와 파생 초기화 순서의 모든 경고 예
- 인터페이스 페이지의 기본 구현 충돌 예 전체
- 가시성 페이지의 생성자·setter 개별 규칙 전체
- 중첩 클래스의 인스턴스 생성. [10-special-classes.md](10-special-classes.md)에 적었다
