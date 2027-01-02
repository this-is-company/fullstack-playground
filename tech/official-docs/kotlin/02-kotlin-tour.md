# Kotlin tour

확인일: 2027-01-02

공식 출처:

- https://kotlinlang.org/docs/kotlin-tour-welcome.html
- https://kotlinlang.org/docs/kotlin-tour-hello-world.html
- https://kotlinlang.org/docs/kotlin-tour-basic-types.html
- https://kotlinlang.org/docs/kotlin-tour-collections.html
- https://kotlinlang.org/docs/kotlin-tour-control-flow.html
- https://kotlinlang.org/docs/kotlin-tour-functions.html
- https://kotlinlang.org/docs/kotlin-tour-classes.html
- https://kotlinlang.org/docs/kotlin-tour-null-safety.html
- https://kotlinlang.org/docs/kotlin-tour-intermediate-extension-functions.html
- https://kotlinlang.org/docs/kotlin-tour-intermediate-scope-functions.html
- https://kotlinlang.org/docs/kotlin-tour-intermediate-lambdas-receiver.html
- https://kotlinlang.org/docs/kotlin-tour-intermediate-classes-interfaces.html
- https://kotlinlang.org/docs/kotlin-tour-intermediate-objects.html
- https://kotlinlang.org/docs/kotlin-tour-intermediate-open-special-classes.html
- https://kotlinlang.org/docs/kotlin-tour-intermediate-properties.html
- https://kotlinlang.org/docs/kotlin-tour-intermediate-null-safety.html
- https://kotlinlang.org/docs/kotlin-tour-intermediate-libraries-and-apis.html

[Welcome to our tour of Kotlin!](https://kotlinlang.org/docs/kotlin-tour-welcome.html)은 설치 없이 브라우저에서 투어를 마칠 수 있다고 적는다. 수정 표시는 17 August 2026이다. 초급은 기초를, 중급은 그다음 이해를 다룬다. 초급·중급 각 장의 수정 표시는 확인 시점 22 December 2026이다.

## 초급: Hello world와 변수

프로그램은 `main()`에서 시작한다. `fun`으로 함수를 선언하고, 본문은 `{}`에 둔다. `println()`과 `print()`는 표준 출력에 쓴다.

```kotlin
fun main() {
    println("Hello, world!")
}
```

`val`은 읽기 전용 변수이고, `var`는 다시 대입할 수 있는 변수다. 읽기 전용 변수는 값을 준 뒤에 바꿀 수 없다. 투어는 기본으로 `val`을 쓰고, 정말 필요할 때만 `var`를 쓰라고 한다. `main()` 바깥, 프로그램 앞쪽에 선언한 변수는 최상위 변수다.

문자열 값은 큰따옴표로 감싼다. 템플릿 식은 `$`로 시작한다. 식을 계산하려면 `${}`에 넣는다.

```kotlin
val customers = 10
println("There are $customers customers")
println("There are ${customers + 1} customers")
```

## 초급: 기본 타입

타입은 그 값으로 할 수 있는 일을 컴파일러에 알려 준다. 정수 `10`을 대입하면 Kotlin은 `Int`로 추론한다. 기본 타입은 정수 `Byte`, `Short`, `Int`, `Long`, 부호 없는 정수 `UByte`, `UShort`, `UInt`, `ULong`, 부동소수점 `Float`, `Double`, `Boolean`, `Char`, `String`이다.

선언만 하고 나중에 초기화하려면 타입을 적어야 한다. 처음 읽기 전에 초기화하지 않으면 오류가 난다.

## 초급: 컬렉션

투어는 List, Set, Map을 다룬다. List는 넣은 순서를 지키고 중복을 허용한다. 읽기 전용은 `listOf()`, 변경 가능은 `mutableListOf()`로 만든다. 인덱스는 `[]`로 읽고, 첫 항목과 마지막 항목은 `.first()`, `.last()`로 본다. 포함은 `in`으로 검사한다. 변경 가능 리스트에 항목을 더하거나 빼려면 `.add()`, `.remove()`를 쓴다.

Set은 순서를 약속하지 않고 유일한 항목만 둔다. Map은 유일한 키가 하나의 값에 대응한다. 없는 키로 값을 읽으면 `null`이 나올 수 있다. 읽기 전용 타입은 호출자가 바꾸지 않는다는 뜻을 API에 남긴다. 변경 가능한 리스트를 `List`에 대입하면 그 참조로는 읽기만 하는 보기가 된다.

## 초급: 제어 흐름

조건은 `if`와 `when`으로 검사한다. 투어는 분기가 여럿이면 `when`을 권한다. 읽기 쉽고, 분기를 더하기 쉽고, 실수가 줄어든다는 이유다. Kotlin에는 삼항 연산자 `condition ? then : else`가 없다. `if`를 식으로 쓰면 값을 돌려준다.

`when`은 검사할 값을 괄호에 두고, 각 분기는 `->`로 동작과 나눈다. 분기는 위에서부터 검사하고, 처음 맞은 분기만 실행한다. `when`도 문 또는 식으로 쓸 수 있다.

범위는 `1..5`처럼 적는다. `for`는 컬렉션이나 범위를 돈다. `while`은 조건이 참인 동안 반복한다.

## 초급: 함수

함수는 `fun`으로 선언한다. 매개변수는 괄호 안에 두고, 각 매개변수에 타입을 적는다. 반환 타입은 괄호 뒤 `:` 다음에 적는다. 의미 있는 값을 돌려주지 않으면 반환 타입은 `Unit`이고, 생략할 수 있다.

이름 있는 인수를 쓰면 호출에서 매개변수 이름을 적고 순서를 바꿀 수 있다. 기본값이 있는 매개변수는 호출에서 생략할 수 있다. 기본값이 있는 매개변수를 하나 건너뛴 뒤에는 그다음 매개변수를 이름으로 적어야 한다.

본문이 식 하나이면 `=`로 본문을 적을 수 있다. 이때 반환 타입을 추론할 수 있다. 람다는 이름 없는 함수다. 컬렉션을 거르거나 바꿀 때 람다를 넘긴다. 후행 람다는 마지막 인수가 함수이면 괄호 밖에 람다를 둔다.

## 초급: 클래스와 데이터 클래스

클래스는 `class`로 선언한다. 프로퍼티는 클래스 이름 뒤 괄호나 본문에 둔다. 괄호 안의 내용을 클래스 헤더라고 한다. 인스턴스는 클래스 이름을 함수처럼 호출해 만든다. `new`는 쓰지 않는다.

```kotlin
class Contact(val id: Int, var email: String)

fun main() {
    val contact = Contact(1, "mary@gmail.com")
    println(contact.email)
}
```

멤버 함수는 클래스 본문에 두고, 인스턴스 뒤에 `.`을 붙여 호출한다. 데이터 클래스는 `data`를 붙인다. `toString()`, `equals()`/`==`, `copy()`가 자동으로 생긴다. 컴파일러는 기본 생성자에 선언한 프로퍼티만 이 함수에 넣는다.

## 초급: null 안전성

기본 타입은 `null`을 받지 않는다. `null`을 허용하려면 타입 뒤에 `?`를 붙인다. 예를 들어 `String?`이다. nullable 값의 멤버는 바로 읽을 수 없다. `if`로 null이 아님을 확인한 뒤에는 컴파일러가 그 값을 널이 아닌 타입으로 다룬다. 안전 호출 `?.`는 값이 null이면 호출을 건너뛰고 null을 돌려준다. Elvis 연산자 `?:`는 왼쪽이 null이면 오른쪽 값을 쓴다.

## 중급

중급 투어는 초급에서 익힌 문법 위에 다음을 올린다.

- 확장 함수: 원본 소스를 바꾸지 않고 클래스에 함수를 더한다. 수신자는 함수가 호출되는 대상이다. `fun String.bold(): String`처럼 수신 타입 뒤에 `.`과 함수 이름을 적는다.
- 스코프 함수: `let`, `apply`, `run`, `also`, `with`. 객체 둘레에 임시 범위를 만들고, 그 안에서 객체를 `this` 또는 `it`으로 다룬다.
- 수신자가 있는 람다: 함수 타입을 `MutableList.() -> Unit`처럼 적는다. 람다 안에서 수신자의 멤버를 이름 없이 쓸 수 있다. DSL을 만들 때 쓴다.
- 클래스와 인터페이스: 클래스는 기본이 상속 불가다. 단일 상속만 되고, 공통 상위는 `Any`다. 인터페이스로 여러 구현을 묶는다.
- 객체: `object`로 인스턴스가 하나인 선언을 만든다. companion object는 클래스 이름만으로 멤버를 부른다.
- open과 특수 클래스: 상속하려면 `open`을 붙인다. 추상 클래스, 봉인 클래스 같은 특수 형태를 소개한다.
- 프로퍼티: 기본 getter/setter와 백킹 필드, 커스텀 접근자를 다룬다.
- null 안전성: 스마트 캐스트, 안전 캐스트 `as?` 같은 흔한 쓰임을 다시 본다.
- 라이브러리와 API: 이미 있는 라이브러리의 패키지와 API를 쓰는 이유를 적는다.

언어 가이드의 자세한 설명은 이 폴더의 해당 노트에 있다. 투어는 개념을 브라우저에서 확인하는 입구로 둔다.

## 이 노트에서 펼치지 않은 공식 페이지

- 각 장의 Practice 문제와 Hint 전체. 공식 페이지가 검증용 과제로 둔다
- 투어에 삽입된 그림과 영상
- 중급 장이 가리키는 언어 가이드의 나머지 세부. 해당 주제 노트에서 펼쳤다
