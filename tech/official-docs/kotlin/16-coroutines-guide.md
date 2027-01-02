# 코루틴 가이드의 나머지 주제

확인일: 2027-01-02

공식 출처:

- https://kotlinlang.org/docs/coroutines-guide.html
- https://kotlinlang.org/docs/coroutines-cancellation.html
- https://kotlinlang.org/docs/composing-suspending-functions.html
- https://kotlinlang.org/docs/coroutine-context-and-dispatchers.html
- https://kotlinlang.org/docs/coroutines-flow.html
- https://kotlinlang.org/docs/channels.html
- https://kotlinlang.org/docs/exception-handling.html
- https://kotlinlang.org/docs/shared-mutable-state-and-concurrency.html
- https://kotlinlang.org/docs/coroutines-debugging.html
- https://kotlinlang.org/docs/select-expression.html

기초는 [15-coroutines.md](15-coroutines.md)에 있다. 이 노트는 [Coroutines guide](https://kotlinlang.org/docs/coroutines-guide.html)가 기초 다음에 두는 주제를 공식 문서가 가르치는 수준으로 정리한다.

## 취소와 시간 제한

[Cancellation and timeouts](https://kotlinlang.org/docs/coroutines-cancellation.html), 수정 표시 26 October 2026에서 취소는 더 이상 필요 없는 작업을 멈추게 한다. 창을 닫거나 화면을 떠날 때, 하트비트나 반복 작업을 멈출 때 쓴다. `Job`이 생명주기와 부모-자식 관계를 나타낸다. `launch`는 `Job`을, `async`는 `Job`을 구현하는 `Deferred`를 돌려준다.

`cancel()`을 직접 부르거나, 부모가 취소되면 자식에게 전파된다. 취소된 코루틴은 다음 취소 검사에서 `CancellationException`을 던진다. `delay()` 같은 라이브러리 suspending 함수는 중단할 때 취소를 검사한다. `awaitCancellation()`은 취소될 때까지 중단하며, `delay(Duration.INFINITE)`와 같다.

잡은 `CancellationException`은 다시 던져야 한다. 취소를 삼키면 구조화된 동시성이 깨진다. CPU만 쓰는 반복은 중단 지점이 없으면 취소를 보지 못한다. `isActive`를 확인하거나 `yield()`로 취소 검사를 넣는다. `finally`에서 자원을 닫는다. 취소된 코루틴에서 suspending 정리가 필요하면 `withContext(NonCancellable)`를 쓴다.

`withTimeout(time)`은 제한 시간을 넘기면 `TimeoutCancellationException`을 던진다. `withTimeoutOrNull`은 예외 대신 `null`을 돌려준다.

## suspending 함수 합성

[Composing suspending functions](https://kotlinlang.org/docs/composing-suspending-functions.html), 수정 표시 27 February 2025에서 코루틴 안의 코드는 일반 코드처럼 기본이 순차다. 첫 결과가 다음 호출을 정하면 순서대로 부른다.

서로 의존하지 않는 두 호출을 동시에 하려면 `async`로 시작하고 나중에 `await`한다. `async`는 기본적으로 바로 시작하므로, 두 `async`를 먼저 만들고 둘 다 기다리면 시간이 겹친다. 게으른 시작은 `start = CoroutineStart.LAZY`이고, `await`나 `start()` 때 시작한다.

`async`를 구조 없이 쓰지 않는다. suspending 함수가 `async`로 일을 시작하고 결과를 기다리지 않으면, 호출자는 그 일이 끝났는지 알 수 없다. 동시 분해가 필요하면 함수가 스코프를 받아 그 안에서 시작하게 하거나, 호출자가 구조를 갖게 한다.

## 컨텍스트와 디스패처

[Coroutine context and dispatchers](https://kotlinlang.org/docs/coroutine-context-and-dispatchers.html), 수정 표시 17 November 2026에서 코루틴은 항상 `CoroutineContext`에서 실행된다. 주요 원소는 `Job`과 디스패처다. 빌더는 선택적인 컨텍스트 인수를 받는다.

매개변수 없는 `launch`는 부모 스코프의 컨텍스트를 물려받는다. `Dispatchers.Default`는 공유 백그라운드 풀이다. `Dispatchers.Unconfined`는 첫 중단 전까지 호출 스레드에서 실행되고, 이후에는 재개한 스레드에서 이어진다. `Dispatchers.IO`는 블로킹 IO에 맞춘 풀이다. `Dispatchers.Main`은 UI 스레드가 있는 플랫폼에서 쓴다. `newSingleThreadContext`는 전용 스레드를 만든다. 비싼 자원이므로 다 쓰면 `close`하거나 재사용한다.

`withContext`는 블록의 컨텍스트를 바꾼다. 블로킹 호출을 코루틴에서 쓸 때는 IO 디스패처로 옮기는 예를 문서가 든다. 디버그 모드에서는 스레드 이름에 코루틴 이름이 붙는다. 자식 코루틴은 부모의 `Job`을 물려받되, 자기 `Job`을 가진다. 부모를 취소하면 자식도 취소되고, 자식만 취소해도 부모는 취소되지 않는다. `coroutineContext[Job]`으로 현재 `Job`을 읽을 수 있다.

스레드는 `ThreadLocal`에 값을 둘 수 있다. 코루틴은 스레드를 옮겨 다닐 수 있으므로, 문맥 값은 `ThreadLocal.asContextElement`로 컨텍스트에 넣는다.

## Flow

[Flows](https://kotlinlang.org/docs/coroutines-flow.html), 수정 표시 13 July 2026에서 Flow는 시간에 따라 비동기로 나오는 값의 순차 스트림이다. suspending 함수가 값 하나를 돌려주는 것과 달리, 여러 값을 다룬다. 파이프라인의 역할은 방출자, 선택적인 중간 연산자, 수집자다. 값은 상류에서 하류로 간다.

cold flow는 수집할 때 값을 만들기 시작한다. 수집자마다 독립적으로 다시 실행된다. `flow { emit(...) }`로 만들고, `collect`로 받는다. `flowOf`, `asFlow`도 쓴다. 중간 연산은 새 Flow를 돌려주고, 수집하기 전에는 실행되지 않는다.

hot flow는 수집과 관계없이 값을 내고, 수집자들이 같은 스트림을 공유한다. `SharedFlow`와 `StateFlow`가 여기에 속한다. `StateFlow`는 현재 값을 가진다.

취소, 예외, 완료는 수집 쪽에서 `catch`, `onCompletion` 같은 연산으로 다룬다. `flowOn`은 상류의 컨텍스트를 바꾼다. 버퍼, 결합, 평탄화 연산은 Flow 페이지의 연산 절에 있다. 테스트에는 Turbine 라이브러리를 안내한다.

## Channel

[Channels](https://kotlinlang.org/docs/channels.html), 수정 표시 01 December 2026에서 `Deferred`가 값 하나를 코루틴 사이에 넘긴다면, Channel은 값의 스트림을 넘긴다. 한쪽이 `send`하고 다른 쪽이 `receive`한다. 버퍼가 없는 기본 채널은 보내는 쪽과 받는 쪽이 만날 때까지 중단한다. `Channel(capacity)`로 버퍼를 둘 수 있다.

닫힌 채널은 `close()` 이후 남은 값을 받은 뒤 수신이 끝난다. `for (x in channel)`로 받을 수 있다. `produce`는 값을 보내는 코루틴을 만들고 `ReceiveChannel`을 돌려준다. 파이프라인, fan-out, fan-in, 버퍼 채널, 티커 채널의 예가 문서에 있다.

## 예외 처리

[Coroutine exceptions handling](https://kotlinlang.org/docs/exception-handling.html), 수정 표시 18 December 2026에서 `launch`는 예외를 자동으로 전파하고, `async`와 `produce`는 사용자가 `await`나 `receive`로 예외를 받게 한다. 루트 코루틴에서 `launch`의 잡히지 않은 예외는 Java의 uncaught 예외처럼 다뤄진다. `GlobalScope`는 delicate API라 `@OptIn(DelicateCoroutinesApi::class)`가 필요하다.

`CoroutineExceptionHandler`는 루트 코루틴과 그 자식의 잡히지 않은 예외를 위한 처리기다. 복구 수단은 아니다. 자식 코루틴은 예외 처리를 부모에게 넘기므로, 자식 컨텍스트에 넣은 처리기는 쓰이지 않는다. `async`는 예외를 `Deferred`에 담으므로 처리기의 영향이 없다.

자식이 `CancellationException`이 아닌 예외를 내면 부모를 그 예외로 취소한다. 부모는 모든 자식이 끝난 뒤 원래 예외를 다룬다. 여러 자식이 실패하면 예외가 모이고, 이후 예외는 suppressed로 붙는다. 감독이 필요하면 `SupervisorJob` 또는 `supervisorScope`를 쓴다. 한 자식의 실패가 형제와 부모를 취소하지 않게 한다. 그래도 실패한 자식의 예외는 처리해야 한다.

## 공유 가변 상태

[Shared mutable state and concurrency](https://kotlinlang.org/docs/shared-mutable-state-and-concurrency.html), 수정 표시 27 September 2024에서 여러 코루틴이 같은 가변 상태를 다루면 경쟁이 생긴다. 해결 방법은 상태를 한 스레드에 가두기, 스레드 안전한 자료구조, `Mutex`로 임계 구역 지키기, actor처럼 상태를 가진 코루틴에 메시지로 요청하기다. `Mutex.lock` 대신 `withLock`을 쓴다. 정밀한 카운터 예가 문서에 있다.

개요 페이지는 공유 상태를 `StateFlow`로 감싸 한쪽이 갱신하고 다른 쪽이 최신 값을 수집하는 방법도 든다.

## 디버그와 Select

[Debug coroutines](https://kotlinlang.org/docs/coroutines-debugging.html), 수정 표시 07 September 2026은 디버그 모드, 스레드 이름, 스택 트레이스 복구를 다룬다. 예외가 다른 코루틴으로 넘어갈 때 원래 예외는 cause로 남고, suppressed 예외는 원래 예외에 붙어 순환을 막는다.

[Select expression](https://kotlinlang.org/docs/select-expression.html), 수정 표시 27 September 2024는 여러 suspending 함수 중 먼저 준비된 것을 고르는 실험 기능이다. `select`는 채널 `onReceive`, `Deferred`의 `onAwait` 등을 절로 둔다. 실험 API이므로 사용 전에 현재 페이지의 안정성 표기를 확인한다.

## 이 노트에서 펼치지 않은 공식 페이지

- Flow 연산자 페이지의 함수별 예 전체. `flow-operators.html`은 확인 시점 404였고, 연산 설명은 Flows 본문에 있다
- 코루틴·Flow IntelliJ 디버그 튜토리얼
- kotlinx.coroutines UI 가이드, KEEP 설계 문서, Android 모범 사례
- Select의 실험 API 전체
- 채널 페이지의 모든 파이프라인 예
- `SharedFlow`/`StateFlow` API의 모든 매개변수
