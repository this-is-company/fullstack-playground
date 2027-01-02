# JDK 27 변경, JVM, 보안, 모니터링

확인일: 2027-01-02

공식 출처:

- https://www.oracle.com/java/technologies/javase/27-relnote-issues.html
- https://www.oracle.com/java/technologies/javase/27all-relnotes.html
- https://docs.oracle.com/en/java/javase/27/language/java-language-changes-release.html
- https://docs.oracle.com/en/java/javase/27/migrate/getting-started.html
- https://docs.oracle.com/en/java/javase/27/vm/java-virtual-machine-technology-overview.html
- https://docs.oracle.com/en/java/javase/27/gctuning/introduction-garbage-collection-tuning.html
- https://docs.oracle.com/en/java/javase/27/security/general-security1.html
- https://www.oracle.com/java/technologies/javase/seccodeguide.html
- https://docs.oracle.com/en/java/javase/27/troubleshoot/general-java-troubleshooting.html
- https://docs.oracle.com/en/java/javase/27/management/overview-java-se-monitoring-and-management.html
- https://docs.oracle.com/en/java/javase/27/jfapi/why-use-jfr-api.html
- https://docs.oracle.com/en/java/javase/27/jmx/introduction-jmx-technology.html
- https://openjdk.org/projects/jdk/27/

## 릴리스 노트를 읽는 법

[JDK 27 릴리스 노트](https://www.oracle.com/java/technologies/javase/27-relnote-issues.html)의 게시일은 2026-09-15다. 페이지는 주요 새 기능, 새 기능, 제거된 기능, 해결된 문제, 기타, Oracle JDK와 OpenJDK의 차이를 나눈다. 명세 변경의 전체 설명은 Java SE 27(JSR 402) 명세에 있고, 이 페이지는 그것을 반복하지 않는다고 적는다. 호환성 문제는 소스, 바이너리, 동작으로 나눈다. GA 빌드의 전체 버전 문자열은 `27+35`이고, 시간대 데이터는 IANA 2026b다. 확인 시점 업데이트 27.0.1.1의 OpenJDK 릴리스 노트는 시간대 데이터 2026e를 적는다.

Oracle JDK와 OpenJDK의 차이 절은 설치 프로그램, 라이선스, `java -version` 출력 등을 비교한다. 그 내용은 [../openjdk-vs-oracle-java/](../openjdk-vs-oracle-java/)에서 다룬다.

## JDK 27의 주요 기능

릴리스 노트와 [OpenJDK JDK 27 프로젝트](https://openjdk.org/projects/jdk/27/)가 적는 주요 항목은 다음과 같다. 프로젝트 페이지는 JDK 27이 2026-09-15에 GA가 되었고, JSR 402의 참조 구현이라고 한다.

| 구분 | 내용 | 상태 |
| --- | --- | --- |
| 언어 | 패턴, `instanceof`, `switch`의 기본 타입 | 다섯 번째 미리보기, JEP 532 |
| 라이브러리 | Lazy Constants | 세 번째 미리보기, JEP 531 |
| 라이브러리 | 구조적 동시성 | 일곱 번째 미리보기, JEP 533 |
| 라이브러리 | Vector API | 열두 번째 인큐베이터, JEP 537 |
| 보안 | TLS 1.3의 포스트퀀텀 하이브리드 키 교환 | JEP 527. `javax.net.ssl`을 쓰는 기존 코드는 기본으로 혜택을 받는다고 한다 |
| 보안 | 암호 객체의 PEM 인코딩 | 세 번째 미리보기, JEP 538 |
| 성능 | 모든 환경에서 G1을 기본 수집기로 | JEP 523 |
| 성능 | 압축 객체 헤더를 기본으로 | JEP 534. 64비트에서 헤더를 96비트에서 64비트로 줄인다 |
| 모니터링 | JFR 기록에서 명령줄 인자와 환경 변수·시스템 속성의 초기값을 프로세스 안에서 가림 | JEP 536 |

미리보기와 인큐베이터 기능은 학습의 기본 경로가 아니다. 확정 기능을 먼저 익히고, 미리보기는 릴리스 노트와 JEP에서 상태를 확인한 뒤 옵션을 켜고 시험한다.

[언어 업데이트](https://docs.oracle.com/en/java/javase/27/language/java-language-changes-release.html)의 Java SE 27 항목은 기본 타입 패턴의 다섯 번째 미리보기 하나다. 큰 언어 변화는 그 앞 릴리스에 있다. Java SE 25에서 모듈 import, 간결한 소스 파일과 인스턴스 `main`, 유연한 생성자 본문이 확정되었다. 간결한 소스 파일에서는 `IO.println`처럼 `IO` 클래스 이름을 붙여 호출한다.

## 마이그레이션

[마이그레이션 가이드 시작](https://docs.oracle.com/en/java/javase/27/migrate/getting-started.html)은 JDK 27의 큰 변경을 다룬다고 한다. 절은 중요한 변경, 보안 업데이트, 제거된 API, 제거된 도구와 구성 요소, 이전 준비, final 필드 변경 제한 준비, JDK 8에서 이후 릴리스로 옮기기, 다음 단계다. 지원 플랫폼은 인증 구성 페이지를 보고, 옮기기 전에 제거 목록을 보고, JDK 17 이상으로 올릴 때는 기본 문자셋을 확인하라고 한다. 하위 절 전체는 가이드를 연다.

Readme는 이전 버전용 프로그램이 대부분 수정 없이 옮겨 간다고 하면서, 보안을 위해 의도적으로 호환을 깬 경우가 있다고 한다.

## HotSpot JVM

[JVM 기술 개요](https://docs.oracle.com/en/java/javase/27/vm/java-virtual-machine-technology-overview.html)는 HotSpot의 주요 특징을 세 가지로 적는다.

- 적응형 컴파일러: 처음에는 인터프리터로 시작하고, 자주 실행되는 부분을 찾아 컴파일하며, 인라이닝 같은 최적화를 고른다.
- 빠른 할당과 가비지 컬렉션
- 큰 공유 메모리 서버에서도 쓰이도록 설계된 스레드 동기화

Oracle JRE 8까지는 클라이언트 VM, 서버 VM, 최소 VM이 있었고, 이후에는 서버 VM만 제공한다고 한다.

## 가비지 컬렉션

[가비지 컬렉션 튜닝 소개](https://docs.oracle.com/en/java/javase/27/gctuning/introduction-garbage-collection-tuning.html)는 HotSpot이 여러 수집기를 제공한다고 한다. 기본은 Garbage-First(G1)다. 이 기본값은 모든 애플리케이션에 최적이 아닐 수 있고, 엄격한 성능 목표가 있으면 수집기와 매개변수를 직접 고른다고 한다. 수집기는 운영체제에서 메모리를 받고, 애플리케이션에 나눠 주고, 아직 쓰는 메모리를 가리고, 쓰지 않는 메모리를 회수한다. 세대별 수집과 병렬·동시 작업으로 효율을 높인다. 수집기별 튜닝 본문은 펼치지 않았다.

## 보안

[보안 가이드의 일반 보안](https://docs.oracle.com/en/java/javase/27/security/general-security1.html)은 용어, 보안 개요, 보안 속성 파일, 표준 알고리즘 이름, 보안 문제 추적을 안내한다. [보안 코딩 가이드라인](https://www.oracle.com/java/technologies/javase/seccodeguide.html)은 Java SE로 안전하게 짜는 규칙을 모은 긴 문서다. 학습 단계에서는 가이드라인의 존재와 주소를 확인하고, 입력 검증, 가변 객체의 노출, 직렬화처럼 규칙이 많은 항목은 해당 절을 연다. 가이드라인 전문은 옮기지 않았다.

[보안 학습 구역](https://dev.java/learn/security/)은 암호화, 서명과 인증서, 도구와 JFR로 보안을 보는 법, 업데이트를 안내한다. 그 본문은 이 노트에서 펼치지 않았다.

## 모니터링과 문제 해결

[모니터링 개요](https://docs.oracle.com/en/java/javase/27/management/overview-java-se-monitoring-and-management.html)는 Java SE의 모니터링과 관리 입구다. [JMX 소개](https://docs.oracle.com/en/java/javase/27/jmx/introduction-jmx-technology.html)는 실행 중인 애플리케이션을 관리하고 감시하는 JMX를 소개한다. [트러블슈팅의 일반 부분](https://docs.oracle.com/en/java/javase/27/troubleshoot/general-java-troubleshooting.html)은 미리 준비하기, 진단 도구, 메모리 누수, Flight Recorder로 성능 문제 보기, 보안 API 문제 추적을 안내한다.

[Flight Recorder API](https://docs.oracle.com/en/java/javase/27/jfapi/why-use-jfr-api.html)는 애플리케이션, JVM, 운영체제 사건을 더 자세히 기록하고, 직접 사건을 만들어 분석하게 한다고 한다. 예는 5초 넘게 걸리는 HTTP GET, 느린 SQL이다. `java.util.logging`도 보안 실패, 설정 오류, 성능 병목, 버그를 남기지만, Flight Recorder는 기록의 정보량, 사건이 일어난 맥락, 시점 제어가 더하다고 비교한다.

학습자가 먼저 쓸 명령은 `java -version`, 예외 스택, `jcmd`, `jps`다. 자세한 진단은 문제가 생겼을 때 위 가이드를 연다.
