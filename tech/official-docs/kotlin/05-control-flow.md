# 제어 흐름과 예외

확인일: 2027-01-02

공식 출처:

- https://kotlinlang.org/docs/control-flow.html
- https://kotlinlang.org/docs/kotlin-tour-control-flow.html
- https://kotlinlang.org/docs/ranges.html
- https://kotlinlang.org/docs/returns.html
- https://kotlinlang.org/docs/exceptions.html

## 조건

[Conditions and loops](https://kotlinlang.org/docs/control-flow.html), 수정 표시 23 September 2026에서 `if`는 괄호 안의 조건과 중괄호 안의 동작을 둔다. `else`와 `else if`로 분기를 더한다. `if`를 식으로 쓰면 반환값을 변수에 바로 넣을 수 있고, 이때 `else`가 필요하다. 이 형태가 다른 언어의 삼항 연산자 자리를 대신한다.

```kotlin
val taller = if (heightAlice > heightBob) heightAlice else heightBob
```

`when`은 여러 분기를 나눈다. 인수가 있으면 그 값을 분기와 비교한다. 인수가 없으면 각 분기의 Boolean 식을 검사한다. 분기는 값, 범위 `in`, 타입 `is`, 여러 조건을 쉼표로 묶은 경우를 쓸 수 있다. `when`을 식으로 쓰고 컴파일러가 모든 경우를 덮었다고 보지 못하면 `else`가 필요하다. 봉인 클래스처럼 가능한 경우가 모두 알려지면 `else`를 생략할 수 있다.

투어는 분기가 여럿일 때 `when`을 권한다. 분기는 위에서부터 검사하고, 처음 맞은 분기만 실행한다.

## 범위와 진행

[Ranges](https://kotlinlang.org/docs/ranges.html), 수정 표시 03 November 2026에서 `rangeTo`와 `..`는 닫힌 범위를 만든다. `..<`는 끝값을 포함하지 않는 범위다. `downTo`는 감소 진행, `step`은 간격을 바꾼다. 범위 포함은 `in`으로 검사한다. 정수 범위는 반복에 바로 쓸 수 있다.

```kotlin
for (i in 1..4) print(i)
for (i in 4 downTo 1) print(i)
for (i in 1..8 step 2) print(i)
for (i in 1..<5) print(i)
```

`Char`와 비교 가능한 타입에도 범위를 쓸 수 있다.

## 반복

`for`는 반복자가 있는 대상을 돈다. 컬렉션, 배열, 범위, 문자열이 해당한다. 인덱스가 필요하면 `indices`나 `withIndex()`를 쓴다.

```kotlin
for (item in items) println(item)
for (i in items.indices) println(items[i])
```

`while`은 조건을 먼저 보고, `do-while`은 본문을 먼저 실행한 뒤 조건을 본다. `break`는 가장 가까운 반복을 끝내고, `continue`는 다음 단계로 넘어간다.

## 반환과 점프

[Returns and jumps](https://kotlinlang.org/docs/returns.html), 수정 표시 29 September 2026에서 Kotlin의 점프 식은 `return`, `break`, `continue`다. `return`은 가장 가까운 함수나 익명 함수에서 빠져나온다. 람다에서 `return`을 쓰면 기본적으로 그 람다를 감싼 함수에서 빠져나온다. 람다만 빠져나오려면 레이블을 쓴다.

```kotlin
ints.forEach lit@{
    if (it == 0) return@lit
    print(it)
}
```

`break`와 `continue`에도 레이블을 붙일 수 있다. 중첩 반복에서 바깥 반복을 끝낼 때 쓴다.

## 예외

[Exception and error handling](https://kotlinlang.org/docs/exceptions.html), 수정 표시 12 August 2026에서 Kotlin의 예외는 기본적으로 모두 unchecked다. 잡을 수는 있지만, 선언하거나 반드시 처리할 필요는 없다. Java의 checked 예외와 다르게 다루는 방법은 Java 상호 운용 문서에 있다.

예외는 `Throwable`의 하위인 `Exception`의 하위 클래스로 나타낸다. `throw`로 던진다. `try`/`catch`/`finally`로 잡는다. `try`는 식이 될 수 있다. `catch`는 위에서부터 맞는 타입을 고른다. `finally`는 `try`가 어떻게 끝나든 실행된다.

```kotlin
val number = try {
    input.toInt()
} catch (e: NumberFormatException) {
    null
}
```

사용자 정의 예외는 `Exception`을 상속해 만든다. `require()`, `check()`, `error()`는 사전 조건과 상태 검사에서 예외를 던지는 표준 함수다. `require`는 `IllegalArgumentException`, `check`는 `IllegalStateException`을 던진다.

`Nothing` 타입은 값을 만들지 않고 끝나는 식의 타입이다. `throw` 식과 반환하지 않는 흐름에 쓰인다.

## 이 노트에서 펼치지 않은 공식 페이지

- `when`의 가드 조건 등 페이지의 나머지 분기 예 전체
- 예외 계층 그림과 Java/Swift/Objective-C 예외 상호 운용의 세부 표
- 범위 클래스 `IntRange` 등의 API 레퍼런스 전체
