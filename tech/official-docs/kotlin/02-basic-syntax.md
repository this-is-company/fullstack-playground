# Kotlin 기본 문법

확인일: 2027-01-01

공식 출처:

- https://kotlinlang.org/docs/basic-syntax.html

[Basic syntax](https://kotlinlang.org/docs/basic-syntax.html)는 기본 문법 요소와 예제를 모은다. 페이지의 수정 표시는 29 September 2026이다.

## 진입점과 함수

프로그램의 진입점은 `main`이다.

```kotlin
fun main() {
    println("Hello world!")
}
```

함수는 매개변수와 반환 타입을 적는다. 본문이 식이면 반환 타입을 추론할 수 있다. 의미 있는 값을 돌려주지 않으면 반환 타입은 `Unit`이고 생략할 수 있다.

```kotlin
fun sum(a: Int, b: Int): Int {
    return a + b
}

fun sum(a: Int, b: Int) = a + b
```

## 변수와 클래스

`val`은 한 번만 대입하는 읽기 전용 변수이고, `var`는 다시 대입할 수 있다. 타입은 추론할 수 있다.

```kotlin
val x: Int = 5
var y: Int = 5
y += 1
```

클래스는 `class`로 정의한다. 선언에 적은 기본 생성자는 자동으로 쓸 수 있다. 클래스는 기본이 `final`이며, 상속하려면 `open`을 붙인다.

```kotlin
class Rectangle(val height: Double, val length: Double) {
    val perimeter = (height + length) * 2
}
```

## 조건, 반복, null

`if`는 식으로도 쓸 수 있다. `when`은 값, 타입, 범위를 나눈다. 범위는 `1..5`처럼 적고, 컬렉션 포함은 `in`으로 검사한다.

```kotlin
fun maxOf(a: Int, b: Int) = if (a > b) a else b

val items = listOf("apple", "banana", "kiwifruit")
for (item in items) {
    println(item)
}
```

`null`이 가능한 참조는 타입 끝에 `?`를 붙인다. 예를 들어 `Int?`다. null 검사 뒤에는 컴파일러가 널이 아닌 타입으로 다룬다.

```kotlin
fun parseInt(str: String): Int? {
    return str.toIntOrNull()
}
```

`is`로 타입을 검사하면, 불변 지역 변수는 그 분기 안에서 자동으로 캐스트된다. 패키지, 문자열 템플릿, while, 람다로 컬렉션을 거르는 예는 같은 공식 페이지에 있다.
