# 프로퍼티

확인일: 2027-01-02

공식 출처:

- https://kotlinlang.org/docs/properties.html
- https://kotlinlang.org/docs/delegated-properties.html
- https://kotlinlang.org/docs/kotlin-tour-intermediate-properties.html
- https://kotlinlang.org/docs/kotlin-tour-classes.html

[Properties](https://kotlinlang.org/docs/properties.html), 수정 표시 02 November 2026에서 프로퍼티는 데이터를 읽고 바꾸는 함수를 직접 쓰지 않고 값을 다루게 한다. 클래스, 인터페이스, 객체, companion object, 최상위에 둘 수 있다. 모든 프로퍼티는 이름, 타입, 자동으로 생기는 getter `get()`을 가진다. 변경 가능하면 setter `set()`도 있다. getter와 setter를 접근자라고 한다.

## 선언과 사용

`val`은 읽기 전용, `var`는 변경 가능이다. 최상위 프로퍼티는 패키지에 속한 값처럼 쓴다. 사용은 이름으로 한다. Java의 getter/setter 관례를 따르는 메서드는 Kotlin에서 프로퍼티로 보인다.

```kotlin
class Address {
    var name: String = "Holmes, Sherlock"
    var street: String = "Baker"
    var city: String = "London"
}
```

## 접근자와 백킹 필드

기본 getter/setter는 코드에 드러나지 않고 컴파일러가 만든다. 백킹 필드는 기본 접근자를 쓰거나, 커스텀 접근자에서 `field`를 참조할 때 생긴다. 커스텀 getter만 있고 다른 프로퍼티로 값을 계산하면 백킹 필드가 없다.

```kotlin
var counter = 0
    set(value) {
        if (value >= 0) field = value
    }
```

`var`의 setter 매개변수 이름은 기본이 `value`다. setter의 가시성을 프로퍼티보다 좁힐 수 있다. `private set`이면 바깥에서는 읽고, 클래스 안에서만 바꿀 수 있다.

컴파일 타임 상수는 `const val`로 적는다. 최상위이거나 객체의 멤버여야 하고, 초기값이 문자열 또는 기본 타입이어야 하며, 커스텀 getter가 없어야 한다.

## 늦은 초기화

`lateinit var`는 선언 뒤에 초기화할 non-null `var` 프로퍼티다. 기본 타입에는 쓸 수 없다. 초기화 전에 읽으면 `UninitializedPropertyAccessException`이 난다. `isInitialized`로 초기화 여부를 볼 수 있다. 의존성 주입처럼 생성 이후에 값이 들어오는 경우에 쓴다.

인터페이스의 프로퍼티는 상태를 직접 갖지 못하고, 구현 클래스가 값을 제공한다.

중급 투어는 백킹 필드, 커스텀 접근자, 확장 프로퍼티를 이어서 설명한다. 확장 프로퍼티는 [13-extensions-and-scope-functions.md](13-extensions-and-scope-functions.md)를 본다.

## 위임 프로퍼티

[Delegated properties](https://kotlinlang.org/docs/delegated-properties.html), 수정 표시 25 September 2024에서 `by`는 접근자 구현을 다른 객체에 맡긴다. 위임 객체는 `getValue`를 제공해야 하고, `var`이면 `setValue`도 제공해야 한다.

표준 위임은 다음과 같다.

- `lazy`: 처음 읽을 때 값을 계산하고 이후에는 그 값을 쓴다. 기본은 동기화되어 한 스레드만 초기화한다.
- `observable`: 값이 바뀐 뒤 콜백을 부른다.
- `vetoable`: 값이 바뀌기 전에 콜백이 거부할 수 있다.
- 맵에 위임: 프로퍼티 이름을 키로 맵에서 값을 읽는다. JSON처럼 키가 정해진 데이터에 쓴다.

```kotlin
val greeting: String by lazy {
    println("initialized")
    "Hello"
}
```

`lazy`는 `val`에 쓰고, `observable`과 `vetoable`은 값이 바뀌는 `var`에 쓴다.

## 이 노트에서 펼치지 않은 공식 페이지

- 위임 프로퍼티의 `ReadOnlyProperty`/`ReadWriteProperty` 구현 예 전체
- `lazy`의 `LazyThreadSafetyMode` 세 가지 세부
- 컴파일 타임 상수의 애너테이션 사용 예
- 중급 투어 프로퍼티 장의 연습 문제
