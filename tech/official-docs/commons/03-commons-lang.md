# Commons Lang

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-lang/
- https://commons.apache.org/proper/commons-lang/userguide.html
- https://commons.apache.org/proper/commons-lang/apidocs/org/apache/commons/lang3/package-summary.html
- https://commons.apache.org/proper/commons-lang/dependency-info.html
- https://commons.apache.org/proper/commons-lang/article3_0.html

## 무엇을 위한 라이브러리인가

[Commons Lang](https://commons.apache.org/proper/commons-lang/)은 표준 Java 라이브러리가 `java.lang`의 핵심 클래스에 충분한 메서드를 주지 않는다고 보고, 그 빈자리를 채운다. 문자열 조작, 기본 수치 메서드, 객체 리플렉션, 동시성, 생성과 직렬화, System 속성을 위한 헬퍼가 있다. `java.util.Date`의 기본 확장과, `hashCode`·`toString`·`equals`를 만드는 유틸리티도 있다.

확인 시점 릴리스는 3.22.0이고, 현재 Javadoc은 Java 8 이상을 대상으로 한다. Lang 3.0 이후는 패키지 `org.apache.commons.lang3`를 쓰므로 Lang 2의 `org.apache.commons.lang`과 동시에 쓸 수 있다.

사용자 가이드 페이지는 가이드가 패키지 Javadoc으로 옮겨졌다고 적는다. 기능 개요는 그 Javadoc의 패키지 설명이 중심이다.

## Maven

```xml
<dependency>
  <groupId>org.apache.commons</groupId>
  <artifactId>commons-lang3</artifactId>
  <version>3.22.0</version>
</dependency>
```

## 패키지 구조

최상위 패키지 `org.apache.commons.lang3`에는 여러 Utils 클래스가 있고, 하위 패키지가 있다. 패키지 설명은 Utils 클래스가 다른 언어의 전역 함수에 가깝고, 독립적이며 스레드에 안전한 static 메서드의 모음이라고 한다. 하위 패키지에는 구현하거나 확장해야 하는 인터페이스와 클래스가 있을 수 있다.

확인 시점 패키지 설명이 나열하는 하위 패키지는 다음과 같다.

| 패키지 | 설명 |
| --- | --- |
| `org.apache.commons.lang3.arch` | `os.arch` 시스템 속성 값을 다룸 |
| `org.apache.commons.lang3.builder` | `equals`, `toString`, `hashCode`, `compareTo`를 일관되게 만듦 |
| `org.apache.commons.lang3.compare` | `Comparable`과 `Comparator` |
| `org.apache.commons.lang3.concurrent` | 멀티스레드 지원 |
| `org.apache.commons.lang3.event` | 이벤트 기반 유틸리티 |
| `org.apache.commons.lang3.exception` | 예외 기능 |
| `org.apache.commons.lang3.function` | `java.lang.function`을 보완하는 함수형 인터페이스와 람다 유틸리티 |
| `org.apache.commons.lang3.math` | 업무용 수학 클래스 확장 |
| `org.apache.commons.lang3.mutable` | 원시 값과 Object의 가변 래퍼 |
| `org.apache.commons.lang3.reflect` | `java.lang.reflect`의 고수준 사용 |
| `org.apache.commons.lang3.stream` | `java.util.stream`을 보완 |
| `org.apache.commons.lang3.text` | deprecated. 텍스트 처리. 이후 기능은 Commons Text 쪽을 본다 |
| `org.apache.commons.lang3.time` | 날짜와 기간 |
| `org.apache.commons.lang3.tuple` | 가변·불변 `Pair`와 `Triple` |
| `org.apache.commons.lang3.util` | `java.util`과 함께 쓰는 클래스 |

대부분의 클래스는 불변이라 스레드에 안전하다고 한다. `CharSet`은 모든 상황에서 스레드 안전이 보장되지 않는다고 적혀 있다. deprecated 메서드는 다음 메이저 버전에서 제거된다. util 클래스에는 쓰지 말라는 경고가 있는 빈 public 생성자가 있는데, Velocity 같은 도구가 빈처럼 접근할 수 있게 하려는 선택이라고 설명한다.

## 문자열

패키지 설명은 Lang을 처음 쓸 때 `StringUtils`부터 보라고 한다. 함께 보는 클래스는 `RandomStringUtils`와 `StringEscapeUtils`다.

- `StringUtils`: `java.lang.String`을 다루는 함수 모음. 시작하기 좋은 메서드로 `capitalize`, `substringBetween` / `Before` / `After`, `split`, `join`을 든다.
- `RandomStringUtils`: 기본 비밀번호처럼 쓸 텍스트 조각을 만드는 방법.
- `StringEscapeUtils`: Java, JavaScript, JSON, HTML, XML을 escape하고 unescape한다. 3.6부터는 Apache Commons Text의 `StringEscapeUtils`를 쓰라고 deprecated 표시가 있다.
- `Strings`: `Strings.CS`와 `Strings.CI` 싱글톤으로 대소문자 구분 여부를 고르는 문자열 연산.
- `CharSequenceUtils`, `RegExUtils`: null에 안전한 `CharSequence` 연산과 정규식 헬퍼.

## 문자, JVM, 직렬화

- `CharUtils`: char와 Character.
- `CharSetUtils`: 문자열을 문자 집합으로 다룬다. `CharSetUtils.delete("testtest", "tr")`는 모든 `t`와 모든 `r`을 지운다.
- `CharRange`, `CharSet`: `CharSetUtils`가 내부에서 쓰며, 직접 쓰는 일은 드물다고 한다.
- `SystemUtils`: 현재 플랫폼 정보를 알아낸다.
- `SystemProperties`: 현재 System 속성 이름과 값.
- `CharEncoding`: 지원되는 문자 인코딩을 본다. Java 7의 `StandardCharsets` 때문에 deprecated다.
- `SerializationUtils`: 직렬화를 단순하게 하고, 직렬화한 뒤 다시 읽어 객체를 복제하는 방법도 제공한다.
- `SerializationException`: 직렬화가 실패할 때 던진다.

## 객체, 클래스, 배열, 불리언

`ObjectUtils`는 Object를 위한 null-safe 함수를 담는다. `ClassUtils`는 리플렉션 헬퍼이며, Class와 Package를 이름순으로 정렬하는 비교자가 있다. 이 비교는 알파벳순이고, `java`와 `javax`를 앞에 두는 관례는 모른다고 한다.

`ArrayUtils`는 원시 타입과 Object 배열을 다룬다. 패키지 설명이 소개하는 동작은 다음과 같다.

- 모든 기본 타입의 빈 배열 싱글톤
- `add`, `clone`, `contains`, `indexOf`, `lastIndexOf`
- `isEmpty`, `isSameLength`, `getLength`
- 인덱스로 지우거나 값으로 지우는 `remove`
- `reverse`, `subarray`
- `toObject`, `toPrimitive`
- 리터럴로 Map을 만드는 `toMap`

공식 패키지 설명의 `toMap` 예:

```java
Map colorMap = ArrayUtils.toMap(new String[][] {
    {"RED", "#FF0000"},
    {"GREEN", "#00FF00"},
    {"BLUE", "#0000FF"}
});
```

`BooleanUtils.toBoolean(String)`은 `Boolean.valueOf`처럼 true/false만 보지 않고, 여러 긍정·부정 문자열을 Boolean으로 바꾼다.

## 그 밖의 최상위 클래스

패키지 설명과 클래스 목록이 함께 보여 주는 이름은 다음과 같다.

- `Validate`: 인자 검증. 설명이 적힌 시점에는 Java 1.2 지원을 이유로 든다.
- `BitField`: 비트마스크 정수를 감싼다.
- `AnnotationUtils`, `EnumUtils`, `LocaleUtils`, `ThreadUtils`, `ClassLoaderUtils`, `ClassPathUtils`
- `Range`, `NumberRange`, `IntegerRange`, `LongRange`, `DoubleRange`
- `RandomUtils`: 표준 `Random`을 보완
- `JavaVersion`, `ArchUtils`, `RuntimeEnvironment`
- `NotImplementedException`

## 어떻게 쓰기 시작하는가

1. Maven에 `commons-lang3`를 넣는다.
2. 필요한 Utils 클래스만 static으로 호출한다. 예를 들어 문자열은 `StringUtils`, 배열은 `ArrayUtils`다.
3. `equals` / `hashCode` / `toString`을 직접 맞추려면 `org.apache.commons.lang3.builder`를 본다.
4. 문자열 이스케이프와 더 넓은 텍스트 알고리즘은 Commons Text 노트를 함께 본다. Lang의 `StringEscapeUtils`와 `org.apache.commons.lang3.text`는 deprecated다.
5. 메서드별 null 처리와 오버로드는 현재 Javadoc에서 확인한다.

2.x에서 3.0으로 올릴 때는 홈이 안내하는 [업그레이드 노트](https://commons.apache.org/proper/commons-lang/article3_0.html)와 Clirr 보고를 본다.
