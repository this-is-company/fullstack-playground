# Actuator와 REST API

확인일: 2027-01-02

공식 출처:

- https://docs.spring.io/spring-boot/reference/actuator/index.html
- https://docs.spring.io/spring-boot/reference/actuator/enabling.html
- https://docs.spring.io/spring-boot/reference/actuator/endpoints.html
- https://docs.spring.io/spring-boot/reference/actuator/monitoring.html
- https://docs.spring.io/spring-boot/reference/actuator/metrics.html
- https://docs.spring.io/spring-boot/reference/actuator/tracing.html
- https://docs.spring.io/spring-boot/reference/actuator/observability.html
- https://docs.spring.io/spring-boot/reference/actuator/loggers.html
- https://docs.spring.io/spring-boot/reference/actuator/auditing.html
- https://docs.spring.io/spring-boot/reference/actuator/http-exchanges.html
- https://docs.spring.io/spring-boot/reference/actuator/process-monitoring.html
- https://docs.spring.io/spring-boot/reference/actuator/jmx.html
- https://docs.spring.io/spring-boot/reference/actuator/cloud-foundry.html
- https://docs.spring.io/spring-boot/how-to/actuator.html
- https://docs.spring.io/spring-boot/api/rest/actuator/index.html

Production-ready Features 입구는 운영에 올린 애플리케이션을 감시하고 관리하는 기능을 소개한다. HTTP 엔드포인트나 JMX로 관리하고, 감사·헬스·메트릭을 자동으로 모을 수 있다.

## 켜기

`spring-boot-actuator`가 운영 준비 기능을 제공한다. 권장 방법은 `spring-boot-starter-actuator`를 넣는 것이다.

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-actuator</artifactId>
</dependency>
```

## 엔드포인트 접근과 노출

기본적으로 `shutdown`과 `heapdump`를 제외한 엔드포인트 접근은 제한되지 않는다. 접근은 `management.endpoint.<id>.access`로 바꾼다. 값은 `none`, `read-only`, `unrestricted`다. 기본을 막으려면 `management.endpoints.access.default=none`으로 두고 필요한 엔드포인트만 연다.

```properties
management.endpoints.access.default=none
management.endpoint.loggers.access=read-only
```

`management.endpoints.access.max-permitted`는 애플리케이션 전체의 상한이다. `none`이면 모두 접근할 수 없고, `read-only`이면 읽기만 된다. 접근할 수 없는 엔드포인트는 컨텍스트에서 빠진다.

노출은 접근과 다르다. 기본으로 HTTP와 JMX에 노출되는 엔드포인트는 `health`뿐이다. 엔드포인트에 민감한 정보가 있을 수 있으므로 노출을 신중히 고르라고 한다.

```properties
management.endpoints.web.exposure.include=health,info,metrics
```

`exclude`가 `include`보다 우선한다. `*`로 모두 포함할 수 있지만, 운영에서는 필요한 것만 연다.

HTTP 기본 경로는 `/actuator`다. `management.endpoints.web.base-path`로 바꾸고, 관리 포트는 `management.server.port`, 주소는 `management.server.address`로 애플리케이션 포트와 나눈다. Spring Security가 있으면 엔드포인트도 기본 보안을 받는다. CSRF 보호, 민감 값 가리기(`management.endpoint.env.show-values` 등), CORS, JSON 응답 형식도 엔드포인트 장에 있다.

## 헬스, 프로브, 정보, SBOM

헬스는 `HealthIndicator`가 모은다. 디스크, 데이터 소스, Redis 등 클래스패스에 맞는 표시기가 자동 구성된다. 세부 정보를 보여 줄지는 `management.endpoint.health.show-details`다. 그룹을 만들면 liveness와 readiness를 나눌 수 있다. Kubernetes 프로브는 `management.endpoint.health.probes.enabled` 또는 관련 설정으로 켜며, `/actuator/health/liveness`와 `/actuator/health/readiness`를 쓴다.

애플리케이션 정보는 `info` 엔드포인트다. `info.*` 프로퍼티, `InfoContributor` 빈, 빌드·git·Java·OS 정보가 모인다. SBOM은 `sbom` 엔드포인트로 소프트웨어 자재 명세를 노출한다.

## 사용자 정의 엔드포인트

`@Endpoint`, `@WebEndpoint`, `@JmxEndpoint`로 만든다. 읽기는 `@ReadOperation`, 쓰기는 `@WriteOperation`, 삭제는 `@DeleteOperation`이다. 웹 전용 동작은 `@Selector`와 입력 파라미터로 경로와 본문을 받는다. 입력 타입 변환, 소비·생산 미디어 타입, 응답 상태, 범위 요청도 지정할 수 있다.

## 모니터링, 메트릭, 추적, 관측

HTTP로 감시할 때는 노출한 엔드포인트를 호출한다. JMX로도 같은 엔드포인트를 볼 수 있다. `spring.jmx.enabled`가 JMX를 켠다.

메트릭은 Micrometer를 쓴다. `metrics` 엔드포인트가 이름과 측정을 보여 주고, Prometheus 같은 레지스트리를 클래스패스에 넣으면 해당 형식으로 내보낸다. `management.metrics.export.*`로 내보내기를 조절한다. 공통 태그는 `management.metrics.tags`다.

추적은 Micrometer Tracing과 Brave 또는 OpenTelemetry 브리지를 쓴다. 샘플링 비율은 `management.tracing.sampling.probability`다. 관측 장은 관측이 메트릭과 추적을 함께 만드는 모델이라고 설명하고, Boot가 HTTP 서버·클라이언트, JDBC 등에 관측을 자동으로 붙인다고 적한다.

로거 엔드포인트는 실행 중에 로그 수준을 보고 바꾼다. 감사는 `AuditEventRepository`가 인증 성공·실패 같은 이벤트를 모으고, `auditevents`로 조회한다. HTTP 교환은 `httpexchanges`가 최근 요청·응답을 보여 주며, 저장소 빈이 필요하다. 프로세스 감시는 `metrics`의 프로세스·시스템 측정과 `threaddump`, `heapdump`를 포함한다.

Cloud Foundry 절은 그 플랫폼에서 Actuator 경로와 보안을 맞추는 방법을 적는다.

## REST API 호출

REST API 문서는 웹 엔드포인트의 요청과 응답 형식을 적는다. 기본 URL은 `/actuator/{id}`다. 타임스탬프는 ISO 8601 오프셋 일시여야 한다. 문서에 나온 JSON을 받으려면 Jackson이 필요하다.

헬스는 `GET /actuator/health`다. 구성 요소와 중첩 구성 요소는 `/actuator/health/{component}`와 그 아래 경로로 본다.

```shell
curl 'http://localhost:8080/actuator/health' -i -X GET -H 'Accept: application/json'
```

`env`는 `GET /actuator/env`로 `Environment`를 보고, 특정 프로퍼티는 `/actuator/env/{toMatch}`다. `configprops`는 구성 프로퍼티 빈을 보여 준다. 민감 값은 기본적으로 가려진다.

`shutdown`은 기본적으로 접근이 막혀 있다. 연 뒤에는 `POST /actuator/shutdown`으로 종료한다.

```shell
curl 'http://localhost:8080/actuator/shutdown' -i -X POST
```

나머지 엔드포인트의 용도와 기본 호출은 다음과 같다.

| 엔드포인트 | 용도 | 기본 호출 |
| --- | --- | --- |
| `beans` | 애플리케이션 빈 | `GET /actuator/beans` |
| `caches` | 캐시 | `GET /actuator/caches` |
| `conditions` | 자동 구성 조건 보고서 | `GET /actuator/conditions` |
| `flyway` | Flyway 마이그레이션 | `GET /actuator/flyway` |
| `heapdump` | 힙 덤프 파일 | `GET /actuator/heapdump` |
| `httpexchanges` | HTTP 교환 | `GET /actuator/httpexchanges` |
| `info` | 애플리케이션 정보 | `GET /actuator/info` |
| `integrationgraph` | Spring Integration 그래프 | `GET /actuator/integrationgraph` |
| `liquibase` | Liquibase 변경 | `GET /actuator/liquibase` |
| `logfile` | 로그 파일 | `GET /actuator/logfile` |
| `loggers` | 로거 수준 | `GET /actuator/loggers`, 변경은 `POST` |
| `mappings` | 요청 매핑 | `GET /actuator/mappings` |
| `metrics` | 메트릭 이름과 값 | `GET /actuator/metrics`, `/actuator/metrics/{name}` |
| `prometheus` | Prometheus 형식 | `GET /actuator/prometheus` |
| `quartz` | Quartz 작업과 트리거 | `GET /actuator/quartz` |
| `scheduledtasks` | 스케줄된 작업 | `GET /actuator/scheduledtasks` |
| `sessions` | Spring Session | `GET /actuator/sessions` |
| `startup` | 시작 단계 | `GET /actuator/startup` |
| `threaddump` | 스레드 덤프 | `GET /actuator/threaddump` |
| `sbom` | SBOM | `GET /actuator/sbom` |
| `auditevents` | 감사 이벤트 | `GET /actuator/auditevents` |

각 REST 페이지는 응답 JSON의 필드를 설명한다. 필드 표는 해당 페이지에서 확인한다.

## How-to

[Actuator how-to](https://docs.spring.io/spring-boot/how-to/actuator.html)는 관리 포트와 주소를 바꾸는 방법, 민감 값 가리기를 바꾸는 방법, 헬스 표시기를 Micrometer 메트릭에 연결하는 방법을 짧게 안내한다.

## 이 노트에서 펼치지 않은 공식 페이지

- 각 REST API 페이지의 응답 필드 표 전체
- 메트릭의 기본 미터 목록 전체와 추적 내보내기 설정의 나머지
- Cloud Foundry 절의 플랫폼별 세부
