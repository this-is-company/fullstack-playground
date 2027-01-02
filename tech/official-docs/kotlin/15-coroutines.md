# 코루틴 개요와 기초

확인일: 2027-01-02

공식 출처:

- https://kotlinlang.org/docs/coroutines-overview.html
- https://kotlinlang.org/docs/coroutines-guide.html
- https://kotlinlang.org/docs/coroutines-basics.html
- https://kotlinlang.org/docs/async-programming.html
- https://kotlinlang.org/docs/coroutines-and-flows-tutorial.html

## 개요

[Coroutines](https://kotlinlang.org/docs/coroutines-overview.html), 수정 표시 01 December 2026에서 애플리케이션은 입력 응답, 데이터 로드, 화면 갱신을 동시에 해야 하는 경우가 많다. 스레드는 OS가 관리하는 독립 실행 경로이지만 무겁고, 많이 만들면 성능 문제가 난다.

Kotlin은 코루틴으로 비동기 코드를 순차 코드처럼 쓴다. 코루틴은 스레드보다 가벼운 동시성 단위다. 스레드를 막지 않고 일시 중단할 수 있다. 대부분의 기능은 `kotlinx.coroutines` 라이브러리가 제공한다. 처음이면 Coroutine basics부터 보라고 한다. suspending 함수, 코루틴 빌더, 구조화된 동시성을 예로 소개한다.

개념은 다음과 같다.

- suspending 함수와 빌더: `suspend`는 긴 작업을 비동기로 멈출 수 있게 표시한다. 새 코루틴은 `CoroutineScope`의 `.launch()`, `.async()`로 시작한다.
- 컨텍스트: `Job`은 생명주기와 구조화된 동시성, `CoroutineDispatcher`는 실행 위치, `CoroutineExceptionHandler`는 잡히지 않은 예외를 다룬다. 컨텍스트는 기본적으로 부모에서 상속된다.
- 값 전달: `Flow`는 수집할 때 값을 내고, `Channel`은 값을 정확히 한 수신자에게 보내며, `SharedFlow`는 모든 수집자에게 값을 나눈다. 공유 가변 상태는 `StateFlow`로 감싸는 방법을 개요가 든다.

[Asynchronous control flow and suspending functions](https://kotlinlang.org/docs/async-programming.html), 수정 표시 02 October 2026은 언어의 suspending 함수와 비동기 제어 흐름을 설명한다. `async`와 `await`는 Kotlin 키워드가 아니다.

[Coroutines guide](https://kotlinlang.org/docs/coroutines-guide.html), 수정 표시 01 December 2026은 `kotlinx.coroutines`의 핵심 기능을 주제별 예로 안내한다. 표준 라이브러리에는 다른 라이브러리가 코루틴을 쓰게 하는 낮은 수준 API만 있다고 적는다. 사용하려면 `kotlinx-coroutines-core` 의존성을 넣는다.

가이드 목차는 기초, 코루틴과 Flow 튜토리얼, 취소와 시간 제한, Flow, suspending 함수 합성, 컨텍스트와 디스패처, 디버그, Channel, 예외 처리, 공유 가변 상태, 실험적 Select, IntelliJ 디버그 튜토리얼이다.

## 기초

[Coroutines basics](https://kotlinlang.org/docs/coroutines-basics.html), 수정 표시 07 September 2026에서 코루틴은 일시 중단할 수 있는 계산이다. 다른 코루틴과 동시에, 때로는 병렬로 실행될 수 있다. JVM과 Kotlin/Native에서는 코루틴도 스레드 위에서 실행된다. 데이터를 기다리는 동안 코루틴은 스레드를 막지 않고 중단하고, 같은 스레드에서 다른 코루틴이 실행될 수 있다.

### suspending 함수

```kotlin
suspend fun greet() {
    println("Hello world from a suspending function")
}
```

suspending 함수는 다른 suspending 함수에서만 호출한다. 진입점에서 부르려면 `main`에도 `suspend`를 붙일 수 있다. 기존 코드나 프레임워크와 맞춰 `suspend main`을 쓸 수 없으면 `runBlocking()`으로 현재 스레드를 막고 호출한다. `suspend`는 언어 키워드이고, 대부분의 코루틴 기능은 라이브러리에 있다.

확인 시점 Gradle Kotlin 의존성 예는 다음과 같다.

```kotlin
implementation("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.11.0")
```

Maven 좌표도 같은 버전 `1.11.0`을 적는다.

### 첫 코루틴

기초 페이지의 예는 `this.launch()`처럼 수신자를 명시한다. 빌더는 `CoroutineScope`의 확장 함수이고, `this`는 현재 스코프다. `delay()`는 스레드를 막지 않고 코루틴을 멈춘다. `withContext(Dispatchers.Default)`는 공유 스레드 풀에서 동시 코드의 진입점을 만든다. 풀의 스레드 수는 실행 시점 CPU 코어 수를 따르고, 최소 두 개다. `withContext` 안에서 시작한 코루틴은 같은 스코프를 공유한다.

실행할 때마다 출력 순서와 스레드 이름이 달라질 수 있다. OS가 스레드 실행 시점을 정하기 때문이다. 출력에 코루틴 이름을 보이려면 `-Dkotlinx.coroutines.debug`를 켠다.

### 구조화된 동시성

코루틴은 부모와 자식의 트리로 생명주기가 묶인다. 부모는 자식이 끝날 때까지 기다린다. 부모가 실패하거나 취소되면 자식도 재귀적으로 취소된다. 새 코루틴은 생명주기를 관리하는 `CoroutineScope` 안에서만 시작한다. 스코프 안의 빌더 블록에서 수신자는 중첩된 `CoroutineScope`이므로, 거기서 시작한 코루틴은 그 자식이 된다.

`coroutineScope()`는 현재 컨텍스트로 새 스코프를 만들고, 블록과 그 안의 코루틴이 모두 끝날 때까지 기다린다. 디스패처가 없으면 `launch`는 `Dispatchers.Default`를 쓴다.

빌더 호출을 함수로 빼려면 수신자를 `CoroutineScope`로 둔다. `fun CoroutineScope.launchAll()`처럼 적는다. 이 함수는 코루틴을 시작만 하고 바로 돌아오므로 `suspend`가 필요 없다.

### 빌더

빌더는 suspending 람다를 받아 코루틴을 시작한다. `launch`, `async`, `runBlocking`, `withContext`, `coroutineScope`가 예다.

- `CoroutineScope.launch()`: 스코프의 나머지 코드를 막지 않고 시작한다. 결과가 필요 없거나 기다리지 않을 때 쓴다. `Job`을 돌려준다.
- `CoroutineScope.async()`: 동시 계산을 시작하고 `Deferred`를 돌려준다. `.await()`로 결과가 준비될 때까지 중단한다. 두 페이지를 동시에 받아 비교하는 예가 문서에 있다.
- `runBlocking()`: 스코프를 만들고, 그 안의 코루틴이 끝날 때까지 현재 스레드를 막는다. suspending이 아닌 코드에서 suspending 코드를 부를 다른 방법이 없을 때만 쓴다.

### 디스패처

디스패처는 코루틴이 쓸 스레드나 스레드 풀을 정한다. 코루틴은 한 스레드에서 멈추고 다른 스레드에서 재개될 수 있다. 멈추기 전에 쓴 값은 같은 코루틴이 재개된 뒤에도 볼 수 있다. 스코프는 생명주기를, 디스패처는 실행 스레드를 정한다.

기본은 부모 스코프의 디스패처를 상속한다. 컨텍스트에 디스패처가 없으면 `Dispatchers.Default`를 쓴다. `Dispatchers.Default`는 공유 백그라운드 풀에서 실행되며, 데이터 처리처럼 CPU를 쓰는 작업에 맞다. `Dispatchers.IO`와 `Dispatchers.Main`은 컨텍스트 문서에서 다룬다. 빌더에 디스패처를 인수로 넘기거나, `withContext`로 블록 전체를 옮길 수 있다.

### 스레드와 비교

스레드는 OS가 스택 메모리를 잡고 커널이 전환한다. 스레드마다 보통 수 MB가 필요하고, JVM은 보통 수천 개 스레드까지 다룬다. 코루틴은 특정 스레드에 묶이지 않고, 멈춘 동안 스레드가 다른 일을 할 수 있다. 한 프로세스에서 수백만 코루틴을 돌려도 자원을 고갈시키지 않는다고 기초 문서가 적는다. 문서는 5만 개 코루틴이 각각 5초를 기다린 뒤 점을 출력하는 예와, 같은 일을 스레드로 하는 예를 비교한다.

[Coroutines and flows – tutorial](https://kotlinlang.org/docs/coroutines-and-flows-tutorial.html), 수정 표시 01 December 2026은 글 목록을 불러오는 애플리케이션으로 코루틴과 Flow를 소개한다. 이 노트는 튜토리얼의 단계 전체를 옮기지 않고, 공식 가이드가 가리키는 실습 입구로 둔다.

가이드의 나머지 주제는 [16-coroutines-guide.md](16-coroutines-guide.md)에 있다.

## 이 노트에서 펼치지 않은 공식 페이지

- 코루틴과 Flow 튜토리얼의 단계별 코드 전체
- KotlinConf 샘플 앱
- 기초 페이지의 스레드 비교 예 전체 출력
- kotlinx.coroutines API 레퍼런스
