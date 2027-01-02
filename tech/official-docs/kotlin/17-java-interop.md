# Java 상호 운용

확인일: 2027-01-02

공식 출처:

- https://kotlinlang.org/docs/java-interop.html
- https://kotlinlang.org/docs/java-to-kotlin-interop.html
- https://kotlinlang.org/docs/jvm-records.html
- https://kotlinlang.org/docs/comparison-to-java.html
- https://kotlinlang.org/docs/mixing-java-kotlin-intellij.html

Kotlin은 Java 코드를 자연스럽게 부르고, Kotlin 코드도 Java에서 쓸 수 있게 설계되어 있다.

## Kotlin에서 Java 호출

[Calling Java from Kotlin](https://kotlinlang.org/docs/java-interop.html), 수정 표시 17 November 2026에서 대부분의 Java 코드는 추가 설정 없이 쓴다. Java 컬렉션도 `for`로 돌고, `list[i] = source[i]`처럼 연산자 관례가 `get`/`set` 호출로 이어진다.

Java의 getter/setter 관례를 따르는 메서드는 Kotlin에서 프로퍼티로 보인다. `getFirstDayOfWeek()`는 `firstDayOfWeek`가 되고, Boolean의 `isLenient()`는 `isLenient`가 된다. 이름이 `get`으로 시작하지 않는 메서드는 그대로 메서드로 부른다.

Java에서 온 타입은 플랫폼 타입이다. null 가능 여부를 Kotlin이 알 수 없어 `String!`처럼 표시된다. 플랫폼 타입은 널이 아닌 타입으로도, nullable 타입으로도 쓸 수 있다. 잘못 가정하면 실행 중에 NPE가 날 수 있다. Java 선언에 `@Nullable`/`@NotNull` 같은 nullness 애너테이션이 있으면 Kotlin이 그 정보를 쓴다.

Java의 void 메서드는 `Unit`을 돌려주는 것으로 본다. Java 배열은 Kotlin에서 쓰지만, Kotlin 배열과 타입이 완전히 같지는 않다. `vararg` Java 메서드에는 배열을 스프레드로 넘긴다. Java의 checked 예외는 Kotlin에서 선언하지 않는다. Java에서 Kotlin 함수를 부를 때 checked 예외를 드러내려면 `@Throws`를 쓴다.

Java 제네릭의 와일드카드는 Kotlin 사용 지점 변성으로 옮겨 쓴다. `List<? extends Number>`는 `List<out Number>`에 해당한다. SAM 인터페이스를 받는 Java 메서드에는 람다를 넘길 수 있다. Java 정적 멤버는 클래스 이름으로 부른다. Java 8+의 기본 메서드도 호출할 수 있다.

`is`처럼 Kotlin 하드 키워드와 같은 Java 이름은 역따옴표로 감싸 부른다.

## Java records

[Using Java records in Kotlin](https://kotlinlang.org/docs/jvm-records.html), 수정 표시 12 August 2026에서 Java record는 불변 데이터를 담는 클래스다. Kotlin 데이터 클래스와 비슷하다. Java에서 선언한 record는 Kotlin 프로퍼티처럼 구성 요소 이름으로 읽는다.

Kotlin에서 record를 선언하려면 데이터 클래스에 `@JvmRecord`를 붙인다. 요구 사항은 JVM 16 바이트코드 대상, 다른 클래스를 명시적으로 상속하지 않을 것, 기본 생성자 매개변수에서 온 것 말고 백킹 필드가 없을 것, 지역 클래스가 아닐 것 등이다. `@JvmRecord`를 기존 클래스에 붙이면 접근자 이름이 바뀌어 바이너리 호환이 깨진다. record 구성 요소에 애너테이션을 퍼뜨리려면 `@all:` 사용 지점 대상을 쓴다.

## Java에서 Kotlin 호출

[Calling Kotlin from Java](https://kotlinlang.org/docs/java-to-kotlin-interop.html), 수정 표시 25 November 2026에서 Kotlin 파일 `Example.kt`의 최상위 함수는 기본적으로 `ExampleKt` 클래스의 정적 메서드가 된다. `@file:JvmName("Utils")`로 클래스 이름을 바꿀 수 있다. 여러 파일의 최상위 선언을 한 클래스로 모으려면 `@file:JvmMultifileClass`와 같은 `@JvmName`을 쓴다.

인스턴스 프로퍼티는 getter/setter로 보인다. `val`은 getter만, `var`는 getter와 setter가 생긴다. `const val`은 Java의 `static final` 필드로 보인다. `lateinit var`의 필드는 기본적으로 보이지 않고, 접근자로 쓴다.

패키지 수준 함수와 `object`의 멤버를 Java 정적 멤버처럼 보이게 하려면 `@JvmStatic`을 쓴다. companion object의 멤버도 `@JvmStatic`이 있으면 클래스의 정적 멤버로 부를 수 있다. 없으면 `Companion`을 거친다.

기본 매개변수는 Java에서 오버로드로 보이지 않는다. Java 호출자가 기본값을 쓰게 하려면 `@JvmOverloads`를 붙인다. 그러면 뒤에서부터 기본값을 생략한 오버로드가 생긴다.

Kotlin의 예외는 모두 unchecked이므로, Java 시그니처에 checked 예외를 남기려면 `@Throws`를 쓴다. `Nothing` 반환은 Java에서 `void`로 보인다. 가변성은 `@JvmSuppressWildcards` 등으로 조절한다. 자세한 규칙은 해당 페이지를 본다.

## Java와 비교, 혼합 프로젝트

[Comparison to Java](https://kotlinlang.org/docs/comparison-to-java.html), 수정 표시 14 October 2026은 Java에 있고 Kotlin에 없는 것, Kotlin에 있고 Java에 없는 것을 나눈다. Java의 checked 예외, 원시 타입과 래퍼의 구분, 정적 멤버, 와일드카드, 삼항 연산자가 Java 쪽에 있고, Kotlin은 null 안전성, 확장, 데이터 클래스, 문자열 템플릿, 스마트 캐스트, 싱글턴 `object`, 범위 등을 언어에 둔다.

기존 Java 프로젝트에 Kotlin을 넣는 시작 절차는 [Adding Kotlin to a Java project](https://kotlinlang.org/docs/mixing-java-kotlin-intellij.html)에 있다. IntelliJ에서 Kotlin 파일과 플러그인을 추가하는 흐름이다. 시작 경로의 입구는 [01-getting-started.md](01-getting-started.md)에도 적었다.

## 이 노트에서 펼치지 않은 공식 페이지

- Java 호출 페이지의 배열, 제네릭, 리플렉션 절 전체
- Java에서 Kotlin 호출 페이지의 서명 생성 규칙 전체
- Java records 페이지의 애너테이션 메타 대상 예 전체
- Comparison to Java의 항목별 예 전체
- mixing-java-kotlin 튜토리얼의 IDE 화면 단계 전체
