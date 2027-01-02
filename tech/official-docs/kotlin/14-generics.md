# 제네릭과 구조 분해

확인일: 2027-01-02

공식 출처:

- https://kotlinlang.org/docs/generics.html
- https://kotlinlang.org/docs/destructuring-declarations.html
- https://kotlinlang.org/docs/functions.html

## 제네릭

[Generics: in, out, where](https://kotlinlang.org/docs/generics.html), 수정 표시 29 September 2026에서 클래스와 함수는 타입 매개변수를 가질 수 있다.

```kotlin
class Box<T>(t: T) {
    var value = t
}

val box = Box(1) // Box<Int>로 추론
```

Java 제네릭은 무공변이다. `List<String>`은 `List<Object>`의 하위 타입이 아니다. 읽기만 하는 API와 쓰기만 하는 API를 안전하게 쓰려고 Java는 와일드카드 `? extends`와 `? super`를 둔다. Kotlin에는 와일드카드가 없고, 선언 지점 변성과 타입 프로젝션이 있다.

`out`은 공변이다. 생산자, 즉 값을 내보내기만 하는 타입 매개변수에 쓴다. `Producer<out T>`이면 `Producer<Cat>`을 `Producer<Animal>`로 쓸 수 있다. `List`는 `out`이라 `List<String>`을 `List<Any>`에 넣을 수 있다.

`in`은 반공변이다. 소비자, 즉 값을 받기만 하는 타입 매개변수에 쓴다. `Consumer<in T>`이면 `Consumer<Animal>`을 `Consumer<Cat>` 자리에 쓸 수 있다.

타입 프로젝션은 사용 지점에서 `Array<out Any>`처럼 적는다. 선언이 무공변인 타입을 특정 호출에서만 공변 또는 반공변으로 쓸 때 쓴다. `Array`는 읽고 쓰므로 기본이 무공변이다.

스타 프로젝션 `*`은 타입 인수를 모를 때의 안전한 표기다. `Foo<out TUpper>`이면 `Foo<*>`는 `Foo<out TUpper>`처럼, `Foo<in T>`이면 `Foo<*>`는 `Foo<in Nothing>`처럼 다룬다.

상한을 적지 않으면 기본 상한은 `Any?`다. 꺾쇠 안에는 상한을 하나만 적을 수 있다. 상한이 둘 이상이면 `where` 절을 쓴다. null을 허용하지 않으려면 `: Any`처럼 상한을 적는다.

```kotlin
fun <T> copyWhenGreater(list: List<T>, threshold: T): List<String>
    where T : CharSequence, T : Comparable<T> {
    return list.filter { it > threshold }.map { it.toString() }
}
```

제네릭은 런타임에 지워진다. `is List<String>`처럼 타입 인수까지 검사할 수는 없다. `is List<*>`처럼 스타 프로젝션으로 검사한다. 인라인 함수의 `reified` 타입 매개변수는 예외다.

## 구조 분해

[Destructuring declarations](https://kotlinlang.org/docs/destructuring-declarations.html), 수정 표시 23 November 2026에서 구조 분해는 객체를 여러 변수로 나눈다.

```kotlin
val (name, age) = person
```

데이터 클래스의 `componentN()`이 이 문법의 바탕이다. `for ((key, value) in map)`처럼 반복에서도 쓴다. 쓰이지 않는 값은 `_`로 건너뛴다. 람다 매개변수에도 구조 분해를 쓸 수 있다.

확인 시점 문서와 What's new 2.5.0은 이름 기반 구조 분해가 only-syntax 모드에서 안정화되었다고 적는다. 기존 `val (x, y)`는 위치 기반을 유지하고, `(val x, val y)`는 이름 기반 구조 분해를 한다. 세부 문법과 기본 모드는 [What's new in Kotlin 2.5.0](https://kotlinlang.org/docs/whatsnew25.html)과 구조 분해 페이지의 현재 본문을 따른다.

## 이 노트에서 펼치지 않은 공식 페이지

- 제네릭 페이지의 Java 와일드카드 비교 예 전체
- 타입 소거의 리플렉션 우회 세부
- 구조 분해의 이름 기반 모드 전환 옵션 전체
- 함수 제네릭의 호출 지점 추론 세부. [06-functions.md](06-functions.md)에 입구만 적었다
