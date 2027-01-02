# 기본 문법

확인일: 2027-01-02

공식 출처:

- https://kotlinlang.org/docs/basic-syntax.html
- https://kotlinlang.org/docs/packages.html
- https://kotlinlang.org/docs/keyword-reference.html
- https://kotlinlang.org/docs/read-standard-input.html
- https://kotlinlang.org/docs/coding-conventions.html

[Basic syntax overview](https://kotlinlang.org/docs/basic-syntax.html)는 기본 문법 요소와 예제를 모은다. 페이지의 수정 표시는 29 September 2026이다. 각 절 끝에서 관련 주제의 자세한 문서로 안내한다.

## 패키지와 가져오기

패키지 지정은 소스 파일 맨 위에 둔다.

```kotlin
package my.demo

import kotlin.text.*
```

디렉터리와 패키지를 맞출 필요는 없다. 소스 파일은 파일 시스템에 자유롭게 둘 수 있다. [Packages and imports](https://kotlinlang.org/docs/packages.html), 수정 표시 07 July 2026은 `import`로 다른 패키지의 선언을 가져오고, `as`로 별칭을 줄 수 있다고 적는다. `kotlin`, `kotlin.collections` 같은 기본 패키지는 따로 가져오지 않아도 보인다.

## 진입점과 출력

Kotlin 애플리케이션의 진입점은 `main`이다.

```kotlin
fun main() {
    println("Hello world!")
}

fun main(args: Array<String>) {
    println(args.contentToString())
}
```

`print`는 인수를 표준 출력에 쓰고, `println`은 인수를 쓴 뒤 줄을 바꾼다. 숫자 `42`도 출력할 수 있다.

## 표준 입력

`readln()`은 사용자가 입력한 한 줄을 문자열로 읽는다. `println()`, `readln()`, `print()`를 함께 써서 입력을 요청하고 보여 줄 수 있다. 자세한 내용은 [Read standard input](https://kotlinlang.org/docs/read-standard-input.html), 수정 표시 29 June 2026을 본다.

## 함수와 변수

매개변수 두 개와 반환 타입이 있는 함수, 본문이 식인 함수, `Unit`을 돌려주는 함수의 예는 공식 페이지에 있다. 본문이 식이면 반환 타입을 추론할 수 있다. `Unit`은 생략할 수 있다.

```kotlin
fun sum(a: Int, b: Int): Int {
    return a + b
}

fun sum(a: Int, b: Int) = a + b
```

변수는 `val` 또는 `var`로 시작한다. `val`은 한 번만 대입하는 읽기 전용 지역 변수이고, `var`는 다시 대입할 수 있다. 타입을 생략하면 추론한다. 선언과 동시에 초기화하면 타입이 필요 없고, 나중에 초기화하려면 타입을 적어야 한다. 변수는 초기화한 뒤에만 쓴다. 최상위에도 변수를 둘 수 있다. 프로퍼티 선언은 [Properties](https://kotlinlang.org/docs/properties.html)를 본다.

## 클래스와 인스턴스

```kotlin
class Shape

class Rectangle(val height: Double, val length: Double) {
    val perimeter = (height + length) * 2
}
```

클래스 선언에 적은 매개변수로 기본 생성자를 자동으로 쓸 수 있다. 인스턴스는 `Rectangle(5.0, 2.0)`처럼 만든다. 상속은 콜론 `:`으로 적는다. 클래스는 기본이 `final`이고, 상속하려면 `open`을 붙인다.

## 주석과 문자열 템플릿

한 줄 주석은 `//`, 블록 주석은 `/* */`다. Kotlin의 블록 주석은 중첩할 수 있다. 문서 주석 문법은 Documenting Kotlin Code를 본다.

```kotlin
var a = 1
val s1 = "a is $a"
a = 2
val s2 = "${s1.replace("is", "was")}, but now is $a"
```

## 조건, 반복, 범위, 컬렉션

`if`는 문으로도, 식으로도 쓴다. 식으로 쓸 때는 `else`가 필요하다.

```kotlin
fun maxOf(a: Int, b: Int) = if (a > b) a else b
```

`for`는 컬렉션의 항목이나 `items.indices`를 돈다. `while`은 인덱스를 직접 올리며 돌 수 있다. `when`은 값, 타입, 부정을 나눈다.

```kotlin
fun describe(obj: Any): String =
    when (obj) {
        1 -> "One"
        "Hello" -> "Greeting"
        is Long -> "Long"
        !is String -> "Not a string"
        else -> "Unknown"
    }
```

범위 포함은 `in`과 `!in`으로 검사한다. `1..5`를 돌 수 있고, `step`과 `downTo`로 진행을 바꿀 수 있다. 컬렉션은 `for`로 돌고, `in`으로 포함을 검사하며, 람다로 `filter`, `sortedBy`, `map`, `forEach`를 잇는다.

## null과 타입 검사

`null`이 가능한 참조는 타입 끝에 `?`를 붙인다. `str.toIntOrNull()`은 정수가 아니면 `null`을 돌려준다. null 검사 뒤에는 컴파일러가 널이 아닌 타입으로 다룬다. 이른 반환으로도 같은 검사를 할 수 있다.

`is`로 타입을 검사하면, 바꿀 수 없는 지역 변수나 프로퍼티는 그 분기 안에서 자동으로 캐스트된다. `!is`로 먼저 빠져나온 뒤에도 같다. `&&`의 오른쪽에서도 왼쪽의 타입 검사가 이어진다.

## 키워드와 연산자

[Keywords and operators](https://kotlinlang.org/docs/keyword-reference.html), 수정 표시 23 November 2026은 토큰을 네 무리로 나눈다.

- 하드 키워드: 항상 키워드이며 식별자로 쓸 수 없다. `as`, `break`, `class`, `fun`, `if`, `in`, `is`, `null`, `object`, `return`, `this`, `val`, `var`, `when`, `while` 등
- 소프트 키워드: 해당 문맥에서만 키워드다. `by`, `catch`, `constructor`, `get`, `import`, `init`, `set`, `where` 등
- 수정자 키워드: 선언의 수정자 목록에서 키워드다. `abstract`, `data`, `inline`, `open`, `override`, `private`, `suspend` 등
- 특수 식별자: `field`, `it` 등

연산자에는 산술, 대입, 논리, 동등 `==`/`!=`, 참조 동등 `===`/`!==`, 비교, 안전 호출 `?.`, Elvis `?:`, not-null 단언 `!!`, 범위 `..`/`..<`, 참조 `::`가 있다. 비트 연산은 `and`, `or` 같은 중위 함수로 한다.

## 이 노트에서 펼치지 않은 공식 페이지

- 키워드 레퍼런스의 토큰별 설명 전체. 분류와 대표 토큰만 적었다
- KDoc 문서 주석 문법 본문
- Documenting Kotlin Code, 패키지 페이지의 가시성 세부. 가시성은 [08-classes.md](08-classes.md)에 적었다
