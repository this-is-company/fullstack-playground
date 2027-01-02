# Commons CLI

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-cli/
- https://commons.apache.org/proper/commons-cli/apidocs/index.html
- https://commons.apache.org/proper/commons-cli/apidocs/org/apache/commons/cli/package-summary.html
- https://commons.apache.org/proper/commons-cli/dependency-info.html

## 무엇을 위한 라이브러리인가

[Commons CLI](https://commons.apache.org/proper/commons-cli/)는 애플리케이션에 전달된 명령줄 옵션을 해석하는 API다. 사용할 수 있는 옵션을 설명하는 도움말도 출력할 수 있다.

지원하는 옵션 형태는 다음과 같다.

- POSIX 형태: `tar -zxvf foo.tar.gz`
- GNU 긴 옵션: `du --human-readable --max-depth=1`
- Java 속성 형태: `java -Djava.awt.headless=true -Djava.net.useSystemProxies=true Foo`
- 값이 붙은 짧은 옵션: `gcc -O2 foo.c`
- 하이픈 하나인 긴 옵션: `ant -projecthelp`

확인 시점 릴리스는 1.11.0이다. CLI 1.0은 Werken, Avalon, Optz의 아이디어와 코드를 합쳐 만들어졌다. 하위 호환이 없는 CLI 2는 2004년에 설계되었지만 끝나거나 릴리스되지 않았고, 그 작업은 Sandbox에 있다. 현재 계획은 1.x를 계속 유지하는 것이다.

패키지 `org.apache.commons.cli`는 명령줄 인터페이스를 보여 주고, 처리하고, 검증하는 API다. 도움말 생성은 `org.apache.commons.cli.help`에 있다.

## Maven

```xml
<dependency>
  <groupId>commons-cli</groupId>
  <artifactId>commons-cli</artifactId>
  <version>1.11.0</version>
</dependency>
```

## 세 단계

Javadoc의 사용자 가이드는 명령줄 처리를 정의, 파싱, 조회의 세 단계로 나눈다.

1. 정의: `Options`에 `Option`을 담아 애플리케이션이 받을 옵션을 정한다. 생성자나 `Options`의 팩토리 메서드로 만들 수 있다.
2. 파싱: `CommandLineParser.parse`가 `Options`와 인자 `String[]`를 받아 `CommandLine`을 돌려준다.
3. 조회: 애플리케이션이 `CommandLine`을 보고 실행 갈래를 고르고 옵션 값을 읽는다.

인자는 `String[]`뿐 아니라 `java.util.List`일 수도 있다. 인덱스로 명령줄의 일부만 파싱할 수 있고, `cvs`처럼 명령 앞에 전역 옵션을 두고 명령 뒤에 명령 전용 옵션을 두는 단계적 파싱도 있다.

```text
myApp -p <port> command -p <printer>
```

## 불리언 옵션

불리언 옵션은 명령줄에 있으면 true, 없으면 false다. 가이드의 DateApp 예는 `-t`가 있으면 시각도 출력한다.

```java
Options options = new Options();
options.addOption("t", false, "display current time");
```

`addOption`의 첫 인자는 옵션 이름, 둘째는 인자 값이 필요한지, 셋째는 도움말에 쓸 설명이다. 불리언 옵션은 값이 없으므로 false를 넘긴다.

```java
CommandLineParser parser = new DefaultParser();
CommandLine cmd = parser.parse(options, args);

if (cmd.hasOption("t")) {
    // 날짜와 시각
} else {
    // 날짜
}
```

권장 파서는 `DefaultParser`다. 1.5부터 `DefaultParser(boolean allowPartialMatching)`가 있다. `-de`를 `debug`만으로 볼지, `debug`와 `extract`로 볼지를 이 값으로 고른다.

## 값이 있는 옵션

```java
options.addOption("c", true, "country code");
String countryCode = cmd.getOptionValue("c");
if (countryCode == null) {
    // 기본 날짜
} else {
    // countryCode에 맞는 날짜
}
```

둘째 인자가 true이면 옵션에 인자 값이 필요하다. 값이 있으면 그 값을 돌려주고, 없으면 null이다.

더 긴 실제 예는 Javadoc 사용자 가이드의 Ant 도움말 예와 옵션 속성 절에 있다.
