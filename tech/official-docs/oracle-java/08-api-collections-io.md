# API: 컬렉션, 스트림, 입출력, 날짜, HTTP

확인일: 2027-01-02

공식 출처:

- https://docs.oracle.com/en/java/javase/27/docs/api/
- https://docs.oracle.com/en/java/javase/27/docs/api/java.base/module-summary.html
- https://docs.oracle.com/en/java/javase/27/core/java-core-libraries1.html
- https://docs.oracle.com/en/java/javase/27/core/java-collections-framework.html
- https://dev.java/learn/api/
- https://dev.java/learn/api/collections-and-streams/collections-framework/
- https://dev.java/learn/api/collections-and-streams/streams/
- https://dev.java/learn/api/io/modernio/
- https://dev.java/learn/api/date-time-regex/date-time/
- https://dev.java/learn/api/date-time-regex/regex/
- https://docs.oracle.com/en/java/javase/27/docs/api/java.net.http/module-summary.html
- https://openjdk.org/groups/net/httpclient/intro.html
- https://docs.oracle.com/en/java/javase/27/intl/internationalization-overview.html

## API 문서를 읽는 법

[API 명세](https://docs.oracle.com/en/java/javase/27/docs/api/)는 두 부분이다. Java SE API는 이름이 `java`로 시작하는 모듈에 있고, JDK API는 이름이 `jdk`로 시작하며 모든 Java SE 구현에 있으리라고 보장하지 않는다. Readme는 API 문서가 명세를 짧게 설명하고 코드 예제에 초점을 두지 않는다고 한다. 사용 예는 튜토리얼과 개발자 가이드에서 본다.

학습자가 먼저 여는 모듈은 `java.base`다. [java.base](https://docs.oracle.com/en/java/javase/27/docs/api/java.base/module-summary.html)는 Java SE의 기초 API를 정의한다. 그 안의 패키지 가운데 학습에 바로 쓰이는 것은 다음과 같다.

| 패키지 | API 문서가 적는 범위 |
| --- | --- |
| `java.lang` | 언어 설계의 기초 클래스 |
| `java.lang.annotation` | 애너테이션 기능의 라이브러리 지원 |
| `java.lang.reflect` | 클래스와 객체의 반영 정보 |
| `java.math` | `BigInteger`, `BigDecimal` |
| `java.io` | 스트림, 직렬화, 파일 시스템 입출력 |
| `java.nio`, `java.nio.file` | 버퍼, 채널, 파일 접근 |
| `java.nio.charset` | 바이트와 유니코드 사이의 문자셋 |
| `java.net` | 네트워크 애플리케이션 |
| `java.time` | 날짜, 시간, 기간 |
| `java.util` | 컬렉션, 날짜의 이전 API, 난수 등 |
| `java.util.concurrent` | 동시성 유틸리티 |
| `java.util.stream` | 스트림 |
| `java.util.regex` | 정규식 |

그 밖의 `java.base` 패키지에는 `java.lang.foreign`, `java.lang.invoke`, `java.lang.module`, `java.text`, `java.security` 등이 있다. 클래스별 메서드 목록은 API 페이지를 연다.

다른 Java SE 모듈의 예는 `java.net.http`(HTTP와 WebSocket), `java.sql`(JDBC), `java.xml`(JAXP), `java.desktop`(AWT와 Swing), `java.logging`, `java.management`다. JDK 전용 모듈의 예는 `jdk.jshell`, `jdk.httpserver`, `jdk.jfr`, 인큐베이터인 `jdk.incubator.vector`다. 모듈 전체 목록은 API 개요에 있다.

[코어 라이브러리 가이드](https://docs.oracle.com/en/java/javase/27/core/java-core-libraries1.html)는 직렬화 필터, 강화된 폐기 표시, XML Catalog, 컬렉션, Process, Preferences, Logging, NIO, 네트워킹, 의사난수, Foreign Function and Memory, Scoped Values, 동시성, Stream Gatherers, Lazy Constants를 안내한다. 이 가이드의 하위 장 전체는 펼치지 않았다.

## 컬렉션

[컬렉션 프레임워크](https://docs.oracle.com/en/java/javase/27/core/java-collections-framework.html)는 컬렉션을 표현하고 다루는 통일된 구조라고 한다. 컬렉션은 `ArrayList`처럼 객체 묶음을 나타내는 객체다. 프레임워크는 서로 다른 API가 함께 동작하게 하고, 새 API를 배우고 만드는 수고를 줄이며, 재사용을 돕는다. 구성은 컬렉션 인터페이스, 범용 구현, 이전 구현(`Vector`, `Hashtable`), 특수 목적 구현, 동시 구현, 래퍼, 편의 구현, 추상 구현이다.

[학습 튜토리얼](https://dev.java/learn/api/collections-and-streams/collections-framework/)의 순서는 다음과 같다.

- 배열 대신 컬렉션을 고르는 이유
- `Iterable`에서 `List`, `NavigableSet`으로 이어지는 계층
- 넣고 꺼내기, 순회
- `List`, `Set`, `SortedSet`, `NavigableSet`
- 팩토리 메서드로 수정 불가 컬렉션 만들기
- 스택과 큐
- `Map`으로 키와 값 다루기
- 람다로 맵 값 다루기

처음에는 `List`와 `ArrayList`, `Set`과 `HashSet`, `Map`과 `HashMap`을 익히면 된다. 순서가 필요하면 리스트, 중복 없는 묶음이면 집합, 이름으로 찾으면 맵을 쓴다.

## 스트림

[스트림](https://dev.java/learn/api/collections-and-streams/streams/)은 메모리 안의 데이터를 map/filter/reduce 방식으로 처리하는 도구라고 한다. 튜토리얼은 기본 개념부터 수집기 설계와 병렬 스트림까지 이어진다. 스트림은 컬렉션을 바꾸지 않고, 중간 연산으로 거르고 바꾼 뒤 최종 연산으로 결과를 모은다. 람다와 메서드 참조를 함께 쓴다.

## 입출력

[현대 Java의 입출력](https://dev.java/learn/api/io/modernio/)은 웹 애플리케이션에서 자주 하는 작업을 다룬다. 텍스트 파일 읽기·쓰기, 웹에서 텍스트·이미지·JSON 읽기, 디렉터리 방문, ZIP 읽기, 임시 파일과 디렉터리 만들기가 여기에 있다. 글은 Java 8 이후 변화를 강조한다.

- Java 18부터 입출력 기본 문자셋은 UTF-8이다.
- `java.nio.file.Files`는 Java 7에 들어왔고 Java 8, 11, 12에서 메서드가 늘었다.
- `InputStream`도 Java 9, 11, 12에서 메서드가 늘었다.
- 글은 `java.io.File`과 `java.io.BufferedReader`가 검색과 예전 예제에 자주 나와도 지금은 낡은 API라고 적는다.

텍스트 파일을 읽을 때는 `Files.readString`과 `Path`, 쓸 때는 `Files.writeString`을 먼저 본다. 파일과 네트워크 자원은 try-with-resources로 닫는다. 전통적인 `java.io` 설명은 [Java I/O API](https://dev.java/learn/api/io/java-io/)에 있고, 네이티브 메모리와 함수 호출은 [Foreign Function and Memory](https://dev.java/learn/api/io/ffm/)에 있다.

콘솔 입출력의 학습용 입구는 `java.lang.IO`다. JDK 25에서 이 클래스가 `java.lang`으로 옮겨져 모든 소스에서 기본으로 보이며, 호출은 `IO.println`처럼 클래스 이름을 붙인다고 [언어 업데이트](https://docs.oracle.com/en/java/javase/27/language/java-language-changes-release.html)가 적는다.

## 날짜와 정규식

[날짜 시간](https://dev.java/learn/api/date-time-regex/date-time/)은 `java.time`이 날짜, 시간, 순간, 기간을 다룬다고 한다. 사람 시간과 기계 시간을 나누고, `LocalDate`, `LocalTime`, `LocalDateTime`, 시간대와 오프셋, `Instant`, `Duration`, `Period`를 소개한다. `DayOfWeek`와 `Month`는 열거형이다. 새 코드는 `java.util.Date`와 `Calendar`보다 `java.time`을 쓴다.

[정규식](https://dev.java/learn/api/date-time-regex/regex/)은 문자열 패턴을 찾고 나누고 바꾸는 API를 다룬다. 패턴 매칭 튜토리얼도 정규식을 패턴의 쉬운 출발점으로 쓴다.

## HTTP Client

[`java.net.http`](https://docs.oracle.com/en/java/javase/27/docs/api/java.net.http/module-summary.html)는 HTTP Client와 WebSocket API를 정의한다. [OpenJDK HTTP Client 소개](https://openjdk.org/groups/net/httpclient/intro.html)는 이 API가 Java 11에 들어왔고, HTTP/1.1, HTTP/2, HTTP/3, 동기·비동기, 반응형 스트림 본문, 빌더 패턴을 지원한다고 한다. JDK 27 문서 홈의 HTTP Client 항목도 이 OpenJDK 소개로 연결된다.

요청을 보내는 순서는 `HttpClient`를 만들고, `HttpRequest`를 만들고, `send` 또는 `sendAsync`로 보내는 것이다. 클라이언트 빌더는 프로토콜, 리다이렉트, 프록시, 인증을 정한다. 요청 빌더는 URI, 메서드, 본문, 제한 시간, 헤더를 정한다. 만들어진 요청은 불변이라 여러 번 보낼 수 있다. 소개 페이지의 GET 예는 응답 본문을 문자열로 받아 출력한다.

## 국제화

[국제화 개요](https://docs.oracle.com/en/java/javase/27/intl/internationalization-overview.html)는 플랫폼이 유니코드를 바탕으로 텍스트, 숫자, 날짜, 통화를 지역 관례에 맞춘다고 한다. `Locale`은 언어와 지역 조합의 식별자다. 학습 단계에서는 문자열이 UTF-16이라는 점, 사용자에게 보여 줄 숫자와 날짜는 로캘을 지정해 포맷한다는 점을 기억하면 된다. 코딩 예는 가이드가 예전 Java Tutorials의 국제화 과정을 가리킨다. 그 과정 본문은 이 노트에서 펼치지 않았다.

## 이어서 볼 API

가상 스레드와 모듈은 [09-concurrency-modules.md](09-concurrency-modules.md)에 있다. 리플렉션과 메서드 핸들은 [학습 구역](https://dev.java/learn/api/reflection-method-handles/)이 따로 있고, 프레임워크를 만들기 전에는 이름과 용도만 알아 두면 된다.
