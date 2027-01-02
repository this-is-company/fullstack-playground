# 로깅

확인일: 2027-01-02

공식 출처:

- https://docs.spring.io/spring-boot/reference/features/logging.html
- https://docs.spring.io/spring-boot/how-to/logging.html

Spring Boot는 내부 로그에 Commons Logging을 쓰고, 실제 구현은 열어 둔다. Java Util Logging, Log4j2, Logback의 기본 설정이 있다. 스타터를 쓰면 기본 구현은 Logback이다. Java Util Logging, Commons Logging, Log4J, SLF4J를 쓰는 의존 라이브러리의 로그도 Logback으로 모은다. 서블릿 컨테이너에 배포하면 Java Util Logging API의 로그는 애플리케이션 로그로 모으지 않는다. 컨테이너나 다른 애플리케이션의 로그가 섞이지 않게 하려는 것이다.

## 형식과 콘솔

기본 한 줄에는 시각, 수준, 프로세스 ID, `---`, 애플리케이션 이름과 그룹(설정했을 때), 스레드, 로거 이름, 메시지가 있다. 추적이 켜져 있으면 상관 ID도 나온다. Logback에는 `FATAL`이 없고 `ERROR`로 대응한다. 이름을 로그에 넣지 않으려면 `logging.include-application-name` 또는 `logging.include-application-group`을 `false`로 둔다.

기본 콘솔 수준은 `ERROR`, `WARN`, `INFO`다. `--debug` 또는 `debug=true`는 임베디드 컨테이너, Hibernate, Spring Boot 같은 핵심 로거의 정보를 늘린다. 애플리케이션 전체를 `DEBUG`로 바꾸지는 않는다. `--trace` 또는 `trace=true`는 핵심 로거와 Spring 포트폴리오 전체의 trace를 켠다. 콘솔 로그를 끄려면 `logging.console.enabled=false`다.

터미널이 ANSI를 지원하면 수준별 색이 붙는다. `spring.output.ansi.enabled`로 자동 감지를 덮을 수 있다. 색은 `%clr` 변환어로 정한다.

## 파일과 회전

파일 로그는 `logging.file.name` 또는 `logging.file.path`로 켠다. 경로만 주면 `spring.log`가 그 디렉터리에 생긴다. 회전은 크기 기준으로 동작한다. `logging.logback.rollingpolicy.max-file-size`, `max-history`, `total-size-cap` 같은 프로퍼티로 조절한다. Log4j2를 쓰면 해당 회전 프로퍼티가 따로 있다.

## 수준과 그룹

수준은 `logging.level.<로거>=DEBUG`처럼 지정한다. 수준 값은 `TRACE`, `DEBUG`, `INFO`, `WARN`, `ERROR`, `FATAL`, `OFF`다. 루트는 `logging.level.root`다.

로그 그룹은 여러 로거를 한 이름으로 묶는다. Boot는 `web`과 `sql` 그룹을 미리 둔다. 직접 그룹을 만들 수도 있다.

```properties
logging.group.tomcat=org.apache.catalina, org.apache.coyote, org.apache.tomcat
logging.level.tomcat=TRACE
```

## 종료 훅과 사용자 설정

로그 종료 훅은 `logging.register-shutdown-hook`으로 다룬다. 기본 설정을 바꾸려면 클래스패스에 구현별 설정 파일을 둔다. Logback은 `logback-spring.xml`, Log4j2는 `log4j2-spring.xml`처럼 `-spring`이 붙은 이름을 쓰면 Boot의 프로파일·환경 확장을 쓸 수 있다. 표준 이름 `logback.xml`도 동작하지만 Boot 확장은 빠진다.

시스템 프로퍼티 `logging.config`로 설정 파일 위치를 지정할 수 있다.

## 구조화 로깅

구조화 로깅은 로그를 JSON 같은 기계가 읽기 쉬운 형식으로 낸다. Boot는 Elastic Common Schema, Graylog Extended Log Format, Logstash JSON을 지원한다. `logging.structured.format.console` 또는 `logging.structured.format.file`에 형식 이름을 넣는다.

JSON 필드 이름을 바꾸거나 더하려면 `logging.structured.json.add`, `rename`, `exclude` 같은 프로퍼티를 쓴다. 스택 트레이스의 길이도 조절할 수 있다. 다른 형식이 필요하면 `StructuredLogFormatter`를 구현하고 형식 프로퍼티에 그 클래스 이름을 넣는다.

## Logback·Log4j2 확장

`-spring` 설정 파일에서는 `<springProfile>`로 프로파일별 설정을 나눈다. `<springProperty>`로 `Environment` 값을 가져온다. Log4j2에서는 Boot가 제공하는 lookup으로 환경 프로퍼티를 읽는다.

## How-to

[Logging how-to](https://docs.spring.io/spring-boot/how-to/logging.html)는 자주 묻는 변경을 모은다. Logback 대신 Log4j2를 쓰려면 `spring-boot-starter-logging`을 빼고 `spring-boot-starter-log4j2`를 넣는다. 로그 설정을 코드로 더 바꾸려면 해당 구현의 사용자 정의 절을 본다. 파일 전용 로그, 수준 변경도 이 how-to에 있다.

## 이 노트에서 펼치지 않은 공식 페이지

- 색 이름·스타일 표 전체와 회전 프로퍼티 표 전체. 로그 장에서 확인한다.
- Logback·Log4j2 확장의 설정 XML 예 전체. 페이지의 예를 따른다.
