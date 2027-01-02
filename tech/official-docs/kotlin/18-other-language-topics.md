# 그 밖의 언어 주제

확인일: 2027-01-02

공식 출처:

- https://kotlinlang.org/docs/operator-overloading.html
- https://kotlinlang.org/docs/annotations.html
- https://kotlinlang.org/docs/idioms.html
- https://kotlinlang.org/docs/coding-conventions.html
- https://kotlinlang.org/docs/opt-in-requirements.html
- https://kotlinlang.org/docs/unused-return-value-checker.html
- https://kotlinlang.org/docs/whatsnew25.html
- https://kotlinlang.org/docs/releases.html
- https://kotlinlang.org/docs/reflection.html
- https://kotlinlang.org/docs/serialization.html
- https://kotlinlang.org/docs/gradle.html
- https://kotlinlang.org/docs/maven.html

앞 노트가 다루지 않은 언어 가이드의 주요 페이지를 여기에 모은다.

## 연산자 오버로딩

[Operator overloading](https://kotlinlang.org/docs/operator-overloading.html), 수정 표시 12 August 2026에서 연산자는 정해진 이름의 멤버 함수나 확장 함수로 구현한다. `operator` 수정자를 붙인다. 이항 연산의 왼쪽이 수신자이고, 단항 연산의 인수가 수신자다.

대표 대응은 다음과 같다.

- `a + b`는 `a.plus(b)`, `a - b`는 `minus`, `a * b`는 `times`
- `a..b`는 `a.rangeTo(b)`, `a in b`는 `b.contains(a)`
- `a[i]`는 `a.get(i)`, `a[i] = b`는 `a.set(i, b)`
- `a()`는 `a.invoke()`
- `++a`/`a++`는 `inc`, `--`는 `dec`
- 비교 `a > b`는 `a.compareTo(b)`
- 증강 대입 `a += b`는 `plusAssign`이 있으면 그것을, 없으면 `plus` 결과를 다시 대입한다. `val`에는 재대입이 없으므로 `plusAssign`이 필요하다

동등 `==`는 `equals()`로 번역되며, `equals`를 오버라이드하면 `hashCode`도 맞춘다. `===`는 오버로드하지 않는다.

## 애너테이션

[Annotations](https://kotlinlang.org/docs/annotations.html), 수정 표시 18 May 2026에서 애너테이션은 `annotation class`로 선언한다. 사용은 `@`로 한다. 생성자 매개변수로 값을 받는다. 허용 타입은 기본 타입, 문자열, 클래스, 열거, 다른 애너테이션, 그리고 이들의 배열이다.

사용 지점 대상으로 `@get:`, `@set:`, `@field:`, `@param:`, `@property:`, `@receiver:` 등을 붙인다. Java 애너테이션도 Kotlin에서 쓸 수 있다. `@Retention`, `@Target`, `@Repeatable`, `@MustBeDocumented`로 Java 쪽 성질을 맞춘다.

## 관용구와 코딩 관례

[Idioms](https://kotlinlang.org/docs/idioms.html), 수정 표시 23 September 2026은 자주 쓰는 짧은 패턴을 모은다. DTO를 데이터 클래스로 만들기, 함수 기본 매개변수, 읽기 전용 리스트, 맵 접근, `lazy`, 확장 함수, 싱글턴 `object`, if not null 축약 `?.let`, 자원은 `use`로 닫기, `try`를 식으로 쓰기 등이 있다.

[Coding conventions](https://kotlinlang.org/docs/coding-conventions.html), 수정 표시 30 November 2026은 이름, 서식, 문서화 습관을 적는다. 클래스는 PascalCase, 함수와 프로퍼티는 camelCase다. 들여쓰기는 공백 4칸이다. 후행 쉼표를 권하는 경우가 있다. 공개 API에는 반환 타입을 명시하는 편이 안전하다. 불변을 기본으로 하고, `val`과 읽기 전용 컬렉션을 권한다.

## opt-in과 사용하지 않은 반환값

[Opt-in requirements](https://kotlinlang.org/docs/opt-in-requirements.html), 수정 표시 01 April 2026에서 실험적이거나 섬세한 API는 `@RequiresOptIn`으로 표시한다. 사용자는 `@OptIn(Marker::class)` 또는 컴파일러 옵션으로 동의한다. 전파 opt-in도 있다.

[Unused return value checker](https://kotlinlang.org/docs/unused-return-value-checker.html), 수정 표시 04 December 2026은 반환값을 쓰지 않은 호출을 검사하는 기능이다. What's new 2.5.0은 이 기능을 안정화했다고 적는다. 사용하지 않은 값을 무시하려면 문서가 정한 방법을 따른다. 확인일에는 해당 페이지의 현재 본문을 연다.

## Kotlin 2.5.0

[What's new in Kotlin 2.5.0](https://kotlinlang.org/docs/whatsnew25.html), 수정 표시 22 December 2026은 릴리스 날짜를 2026-12-02로 적고, Kotlin/Wasm이 Stable이 되었다고 한다. 주요 항목은 다음과 같다.

- 언어: only-syntax 모드의 이름 기반 구조 분해 안정화, 사용하지 않은 반환값 검사, 컴파일 타임 상수 개선
- 표준 라이브러리: `if` 식의 흔한 패턴을 위한 실험 함수, 유니코드 코드 포인트의 실험 지원
- Kotlin/JVM: Java 28 지원
- Kotlin/Native: Swift export Beta와 새 Gradle DSL
- Kotlin Multiplatform: 멀티플랫폼 라이브러리의 새 게시 형식
- Kotlin/JS: es2020 대상 지원
- 컴파일러: klib 컴파일 때 인라인 함수 동작의 일관성

IDE를 최신으로 올린 뒤 빌드 스크립트의 Kotlin 버전을 2.5.0으로 바꾼다. 확인 시점에는 2.5.20-Beta1의 What's new도 있다. 주소는 [https://kotlinlang.org/docs/whatsnew-eap.html](https://kotlinlang.org/docs/whatsnew-eap.html), 수정 표시 22 December 2026이다. 안정 버전 노트는 2.5.0이다. 릴리스 주기는 [Kotlin release process](https://kotlinlang.org/docs/releases.html)를 본다.

## 언어 주변 문서의 입구만

- [Reflection](https://kotlinlang.org/docs/reflection.html), 수정 표시 17 November 2026: 런타임에 클래스와 멤버를 조사한다. `kotlin-reflect`가 필요하다.
- [Serialization](https://kotlinlang.org/docs/serialization.html), 수정 표시 23 October 2026: kotlinx.serialization의 입구다. JSON 사용 본문은 이 노트에서 펼치지 않았다.
- [Gradle](https://kotlinlang.org/docs/gradle.html), 수정 표시 12 August 2026와 [Maven](https://kotlinlang.org/docs/maven.html), 수정 표시 13 October 2026: 빌드 도구 문서 입구다.

## 이 노트에서 펼치지 않은 공식 페이지

- 코딩 관례의 서식·문서화 규칙 전체
- 관용구 페이지의 패턴 전체. 대표 항목만 적었다
- What's new 2.5.0의 항목별 예와 2.5.20-Beta1 본문, 이전 버전 What's new, 호환성 가이드 개별 항목
- 리플렉션, 직렬화, Gradle, Maven 본문
- 연산자 오버로딩의 모든 연산자 표 행
