# Kotlin 시작하기

확인일: 2027-01-02

공식 출처:

- https://kotlinlang.org/docs/home.html
- https://kotlinlang.org/docs/getting-started.html
- https://kotlinlang.org/docs/jvm-get-started.html
- https://kotlinlang.org/docs/jvm-test-using-junit.html
- https://kotlinlang.org/docs/mixing-java-kotlin-intellij.html
- https://kotlinlang.org/docs/jvm-get-started-spring-boot.html
- https://kotlinlang.org/docs/server-overview.html

## 문서 홈

[Kotlin docs](https://kotlinlang.org/docs/home.html)는 확인 시점 최신 안정 버전을 2.5.0으로 적는다. 페이지의 수정 표시는 홈에 없다. 홈은 첫 프로젝트, 온라인 실행, 기본 문법과 투어, Multiplatform, 주요 주제로 문서를 나눈다.

언어를 처음 배우면 설치 없이 브라우저에서 할 수 있는 [Kotlin tour](https://kotlinlang.org/docs/kotlin-tour-welcome.html)를 권한다. 문법을 짧게 보려면 [Basic syntax](https://kotlinlang.org/docs/basic-syntax.html)를 연다.

## 설치

[Get started with Kotlin](https://kotlinlang.org/docs/getting-started.html)은 Kotlin을 간결하고, 여러 플랫폼을 겨냥하며, Java와 다른 언어와 상호 운용되는 현대 언어로 소개한다. 페이지의 수정 표시는 04 December 2026이고, 최신 릴리스 표기는 2.5.0이다.

Kotlin은 IntelliJ IDEA와 Android Studio의 각 릴리스에 들어 있다. 시작하려면 둘 중 하나를 설치한다.

## 용도별 시작 경로

시작 문서는 용도를 콘솔, 백엔드, 크로스플랫폼, Android로 나눈다.

### 콘솔

콘솔 애플리케이션과 단위 테스트의 순서는 다음과 같다.

1. IntelliJ IDEA 프로젝트 마법사로 기본 JVM 애플리케이션을 만든다. [Create a console app](https://kotlinlang.org/docs/jvm-get-started.html), 수정 표시 16 March 2026.
2. 첫 단위 테스트를 작성한다. [Test Java code using Kotlin and JUnit](https://kotlinlang.org/docs/jvm-test-using-junit.html), 수정 표시 13 October 2026.

콘솔 튜토리얼은 IntelliJ IDEA를 설치한 뒤 File | New | Project에서 Kotlin을 고른다. 빌드 시스템은 IntelliJ 기본 빌더를 권하고, 더 복잡한 설정이 필요하면 Maven 또는 Gradle을 고른다. Gradle이면 빌드 스크립트 언어로 Kotlin 또는 Groovy를 고른다. JDK는 설치된 것을 고르거나 Add JDK, Download JDK로 지정한다. Add sample code를 켜면 `"Hello World!"` 샘플이 생긴다.

Gradle을 고르면 `build.gradle(.kts)`에 `kotlin("jvm")` 플러그인과 콘솔 애플리케이션에 필요한 의존성이 들어간다. 튜토리얼이 적는 플러그인 버전은 확인 시점 2.5.0이다.

```kotlin
plugins {
    kotlin("jvm") version "2.5.0"
    application
}
```

소스는 `src/main/kotlin`의 `Main.kt`에 둔다. 튜토리얼은 `readln()`으로 이름을 읽고, 문자열 템플릿 `$name`으로 인사하도록 고친다. 실행은 IDE의 Run으로 한다.

JUnit 튜토리얼은 Java와 Kotlin을 섞은 프로젝트에서 Kotlin으로 Java 코드를 검증한다. 요구 사항은 IntelliJ IDEA 또는 Kotlin 확장이 있는 VS Code, Java 17 이상이다. 샘플 저장소는 `https://github.com/kotlin-hands-on/kotlin-junit-sample.git`이다. 테스트는 Maven 또는 Gradle로 실행한다. 이 노트는 혼합 프로젝트에서 테스트를 돌리는 입구만 적고, 샘플 모듈의 모든 단계는 공식 튜토리얼을 따른다.

### 백엔드

기존 Java 프로젝트에 Kotlin을 넣는 경로:

- [Adding Kotlin to a Java project](https://kotlinlang.org/docs/mixing-java-kotlin-intellij.html), 수정 표시 21 October 2026
- Java Maven 프로젝트에 Kotlin 테스트를 추가하는 방법은 위의 JUnit 튜토리얼을 쓴다

Kotlin으로 백엔드를 처음부터 만드는 경로:

- [Get started with Spring Boot and Kotlin](https://kotlinlang.org/docs/jvm-get-started-spring-boot.html), 수정 표시 19 December 2026
- HTTP API는 Ktor 문서 [https://ktor.io/docs/creating-http-apis.html](https://ktor.io/docs/creating-http-apis.html)로 안내한다

[Backend development with Kotlin](https://kotlinlang.org/docs/server-overview.html), 수정 표시 13 October 2026은 서버 쪽 Kotlin의 개요다. Spring Boot 시작 문서는 프로젝트 만들기, 데이터 클래스 추가, 데이터베이스, `CrudRepository`로 이어진다. 이 노트는 시작 경로만 적고, Spring Boot·Ktor 본문은 각 공식 문서를 연다.

### 크로스플랫폼과 Android

크로스플랫폼은 [Kotlin Multiplatform 시작](https://kotlinlang.org/docs/multiplatform/get-started.html)으로 안내한다. 환경 준비, iOS·Android 첫 앱, 네이티브 UI를 유지한 로직 공유, UI까지 공유, 기존 Android 앱을 iOS로, Ktor와 SQLdelight, 샘플 프로젝트가 이어진다.

Android는 Google의 시작 안내 [https://developer.android.com/kotlin/get-started](https://developer.android.com/kotlin/get-started)를 읽으라고 한다.

## 도움

문제가 있으면 Kotlin Slack 초대를 받거나 이슈 트래커 [https://youtrack.jetbrains.com/issues/KT](https://youtrack.jetbrains.com/issues/KT)에 보고한다. 브라우저에서 코드를 실행하려면 [https://play.kotlinlang.org/](https://play.kotlinlang.org/)를 쓴다.

## 이 노트에서 펼치지 않은 공식 페이지

- Spring Boot 튜토리얼의 프로젝트 생성 이후 단계, 데이터베이스, `CrudRepository` 본문
- Ktor HTTP API 문서 본문
- Kotlin Multiplatform 빠른 시작과 첫 앱 본문
- Google Android Kotlin 시작 안내 본문
- JUnit 샘플의 Maven·Gradle 설정 화면 전체
