# Commons Logging

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-logging/
- https://commons.apache.org/proper/commons-logging/guide.html
- https://commons.apache.org/proper/commons-logging/dependency-info.html
- https://commons.apache.org/proper/commons-logging/apidocs/org/apache/commons/logging/package-summary.html

## 무엇을 위한 라이브러리인가

[Commons Logging](https://commons.apache.org/proper/commons-logging/)은 여러 로깅 구현을 감싸는 얇은 다리다. 라이브러리는 로그를 남기고 싶지만, 특정 로깅 구현을 애플리케이션 전체에 강요할 수는 없다. commons-logging API를 쓰는 라이브러리는 실행 시점에 아무 로깅 구현과도 함께 쓸 수 있다.

애플리케이션도 commons-logging을 고를 수 있다. 구현 독립성이 라이브러리만큼 중요하지는 않지만, 코드를 다시 컴파일하지 않고 로깅 구현을 바꿀 수 있다.

확인 시점 릴리스는 1.4.0이다. 패키지는 `org.apache.commons.logging`다.

## Maven

```xml
<dependency>
  <groupId>commons-logging</groupId>
  <artifactId>commons-logging</artifactId>
  <version>1.4.0</version>
</dependency>
```

## 빠른 시작

가이드는 대부분의 경우 전체 `commons-logging.jar`를 클래스패스에 넣으면 JCL이 스스로 합리적으로 설정된다고 한다. 선호하는 로깅 시스템을 발견할 가능성이 크고, JCL을 따로 설정하지 않아도 될 수 있다.

선호하는 로깅 라이브러리가 있으면 `commons-logging.properties`로 그 라이브러리를 지정하는 편이 낫다. 그러면 JCL은 그 시스템에만 로그를 보내고, 그 시스템을 쓰지 못하게 하는 설정 문제를 보고한다.

아무 라이브러리도 지정하지 않으면, 찾았지만 초기화하지 못한 로깅 라이브러리는 조용히 건너뛰고 다른 후보를 찾는다. 추측한 라이브러리를 쓸 수 없다고 해서 애플리케이션이 실패해서는 안 된다는 설계다. 특정 라이브러리를 반드시 쓰려면 발견 과정을 끄고 그 라이브러리를 고정한다.

## Log와 LogFactory

두 추상은 `Log`와 `LogFactory`다. 특정 `Log` 구현을 지정하는 일은 유용하다. `LogFactory` 구현을 직접 지정하는 일은 고급 사용자용이다.

표준 로그 팩토리의 선택 순서는 다음과 같다.

1. Log4j API가 클래스패스에 있고 SLF4J로 우회되지 않으면 `Log4jApiLogFactory`가 Log4j API로 보낸다.
2. 그렇지 않고 SLF4J가 있으면 `Slf4jLogFactory`가 SLF4J로 보낸다.
3. 그렇지 않으면 레거시 `LogFactoryImpl`을 쓴다.

레거시 구현의 발견 순서는 다음과 같다.

1. `commons-logging.properties` 등의 설정 속성 `org.apache.commons.logging.Log`. 이전 이름 `org.apache.commons.logging.log`도 본다. 1.1부터는 `priority`가 가장 높은 파일을 쓴다.
2. 같은 이름의 시스템 속성
3. `java.logging` 모듈이 있으면 `Jdk14Logger`
4. 기본 `SimpleLog`

JCL은 로그 메시지를 전달하는 다리만 제공한다. 아래 로깅 시스템의 설정 API는 제공하지 않는다. 초기화, 설정, 종료가 필요하면 그 로깅 라이브러리의 문서를 따른다.

배포 jar는 가이드가 `commons-logging.jar`, `commons-logging-api.jar`, `commons-logging-adapters.jar`로 나눈다.

## 코드에서 쓰기

```java
import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;

public class CLASS {
    private Log log = LogFactory.getLog(CLASS.class);
}
```

애플리케이션 코드에서는 `static`이 클래스마다 Log 하나를 만들어 더 효율적이고 권장된다. 서블릿이나 컨테이너처럼 공유 클래스 로더로 배포되어 스레드 컨텍스트 클래스 로더가 달라질 수 있는 클래스에서는 `static`으로 두면 안전하지 않다. 라이브러리 코드에서는 `static`을 피한다.

메시지 메서드:

```java
log.fatal(Object message);
log.fatal(Object message, Throwable t);
log.error(Object message);
log.error(Object message, Throwable t);
log.warn(Object message);
log.warn(Object message, Throwable t);
log.info(Object message);
log.info(Object message, Throwable t);
log.debug(Object message);
log.debug(Object message, Throwable t);
log.trace(Object message);
log.trace(Object message, Throwable t);
```

Log4j 1.2, Avalon LogKit, Lumberjack용 구현도 있지만 기본으로는 꺼져 있다.
