# Kotlin 학습 노트

확인일: 2027-01-02

공식 출처:

- https://kotlinlang.org/docs/home.html
- https://kotlinlang.org/docs/
- https://kotlinlang.org/docs/getting-started.html
- https://kotlinlang.org/docs/llms.txt

Kotlin 언어 문서는 kotlinlang.org다. 문서 입구 [https://kotlinlang.org/docs/](https://kotlinlang.org/docs/)는 [https://kotlinlang.org/docs/home.html](https://kotlinlang.org/docs/home.html)로 이어진다. 확인 시점 최신 안정 버전 표기는 2.5.0이다. IntelliJ IDEA 사용법은 [../intellij/](../intellij/)에 있다.

[https://www.jetbrains.com/kotlin/](https://www.jetbrains.com/kotlin/)는 확인 시점에 [https://kotlinlang.org/](https://kotlinlang.org/)로 이동한다. 이동한 페이지는 언어와 생태계 소개이며, 언어 레퍼런스 본문은 kotlinlang.org의 docs다.

이 폴더는 공식 문서의 시작, 기본 문법, 클래스, 함수, 컬렉션, null 안전성, 코루틴, 그리고 언어 가이드의 나머지 주요 주제를 사용법 중심으로 정리한다. 공식 페이지를 통째로 옮기지는 않았다. 짧은 예제는 공식 문서의 개념을 확인하는 수준으로만 적었다.

주간 변경 확인 때 다시 읽을 공식 주소:

- https://kotlinlang.org/docs/home.html
- https://kotlinlang.org/docs/getting-started.html
- https://kotlinlang.org/docs/kotlin-tour-welcome.html
- https://kotlinlang.org/docs/basic-syntax.html
- https://kotlinlang.org/docs/classes.html
- https://kotlinlang.org/docs/functions.html
- https://kotlinlang.org/docs/collections-overview.html
- https://kotlinlang.org/docs/null-safety.html
- https://kotlinlang.org/docs/coroutines-overview.html
- https://kotlinlang.org/docs/coroutines-guide.html
- https://kotlinlang.org/docs/whatsnew25.html

## 파일

| 파일 | 공부하는 것 |
| --- | --- |
| [01-getting-started.md](01-getting-started.md) | 문서 홈, 설치, 콘솔·백엔드 시작 경로 |
| [02-kotlin-tour.md](02-kotlin-tour.md) | Kotlin tour 초급·중급이 가르치는 기초 |
| [03-basic-syntax.md](03-basic-syntax.md) | 패키지, 진입점, 입출력, 변수, 주석, 키워드 |
| [04-types.md](04-types.md) | 숫자, 부호 없는 정수, Boolean, Char, String, 배열, 캐스트, 타입 별칭 |
| [05-control-flow.md](05-control-flow.md) | `if`, `when`, 범위, 반복, 반환과 점프, 예외 |
| [06-functions.md](06-functions.md) | 함수 선언, 기본값, 이름 있는 인수, `vararg`, 범위 |
| [07-lambdas-and-higher-order.md](07-lambdas-and-higher-order.md) | 고차 함수, 람다, 인라인, 타입 안전 빌더, 컨텍스트 매개변수 |
| [08-classes.md](08-classes.md) | 클래스, 생성자, 상속, 인터페이스, 가시성 |
| [09-properties.md](09-properties.md) | 프로퍼티, 접근자, `lateinit`, 위임 프로퍼티 |
| [10-special-classes.md](10-special-classes.md) | 데이터, 봉인, 열거, 객체, 중첩, 인라인 값, SAM |
| [11-collections.md](11-collections.md) | List, Set, Map, 연산, 시퀀스, 범위 |
| [12-null-safety.md](12-null-safety.md) | nullable 타입, 안전 호출, Elvis, 동등성 |
| [13-extensions-and-scope-functions.md](13-extensions-and-scope-functions.md) | 확장, 스코프 함수, `this` |
| [14-generics.md](14-generics.md) | 제네릭, `in`/`out`/`where`, 구조 분해 |
| [15-coroutines.md](15-coroutines.md) | 코루틴 개요와 기초 |
| [16-coroutines-guide.md](16-coroutines-guide.md) | 취소, 컨텍스트, Flow, Channel, 예외, 공유 상태 |
| [17-java-interop.md](17-java-interop.md) | Java에서 Kotlin 호출, Kotlin에서 Java 호출 |
| [18-other-language-topics.md](18-other-language-topics.md) | 연산자, 애너테이션, 관용구, 코딩 관례, Kotlin 2.5.0 |

이전의 짧은 파일 `01-docs.md`, `02-basic-syntax.md`는 위 학습 노트로 바꿨다.

## 문서 입구

문서 홈이 앞에 두는 항목은 다음과 같다.

- Get started with Kotlin: IntelliJ IDEA 또는 Android Studio에서 첫 프로젝트
- Try Kotlin online: [https://play.kotlinlang.org/](https://play.kotlinlang.org/)
- First steps: Basic syntax, Kotlin tour
- Kotlin Multiplatform: 빠른 시작, 개요, Compose Multiplatform, 네이티브 UI를 유지한 로직 공유
- Featured topics: What's new in Kotlin 2.5.0, 표준 라이브러리 API 레퍼런스, Gradle, Maven, Collections, Coroutines

언어 가이드의 본문은 투어와 개별 문서 페이지에 있다. 목차 확인에는 [https://kotlinlang.org/docs/llms.txt](https://kotlinlang.org/docs/llms.txt)를 썼다.

## 펼치지 않은 범위

요청한 언어 주제는 공식 문서가 가르치는 수준까지 펼쳤다. 폴더 전체에서 본문을 펼치지 않은 공식 범위는 다음과 같다. 각 노트 끝에도 그 노트가 펼치지 않은 페이지를 적었다.

- Kotlin Multiplatform, Compose Multiplatform 본문. 문서 홈은 시작 주소를 안내하고, 이 폴더는 언어 주제를 다룬다.
- Kotlin/JS, Kotlin/Wasm, Kotlin/Native, Android 전용 문서. 대상 플랫폼 가이드라 언어 노트에서 본문을 옮기지 않았다.
- Gradle·Maven 빌드 가이드, 컴파일러 옵션, 명령줄 컴파일러, 컴파일러 플러그인, KSP, Dokka
- 표준 라이브러리 API 레퍼런스 전체. 컬렉션·범위처럼 언어 가이드가 가르치는 사용만 적었다.
- kotlinx.serialization, Lincheck, 라이브러리 작성자 가이드
- What's new의 이전 버전 본문과 호환성 가이드의 개별 항목. 확인 시점 안정 버전은 [18-other-language-topics.md](18-other-language-topics.md)에 요지만 적었다.
- 코루틴 Select 식의 실험 세부, IntelliJ 디버그 튜토리얼, UI 가이드, Android 모범 사례, kotlinx.coroutines API 레퍼런스 전체
- 투어의 연습 문제 풀이 전체, 그림·영상만 있는 자료
- Ktor HTTP API, Google의 Android Kotlin 시작 안내. 시작 문서가 외부 문서로 안내한다.
