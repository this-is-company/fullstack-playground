# Oracle Java 학습 노트

확인일: 2027-01-02

공식 출처:

- https://docs.oracle.com/en/java/
- https://docs.oracle.com/en/java/javase/27/
- https://dev.java/learn/

이 폴더는 Oracle Java 문서와, 그 문서가 안내하는 학습 튜토리얼을 따라 사용법을 정리한다. 설치와 실행, 언어, 학습자가 쓰는 API, 도구, 모듈, 명세 입구를 다룬다. Oracle Database는 [../oracle-database/](../oracle-database/)에, OpenJDK와의 라이선스·배포 차이는 [../openjdk-vs-oracle-java/](../openjdk-vs-oracle-java/)에 있다.

확인 시점 Java SE 문서의 현재 버전 목록에는 JDK 27, 25, 21, 17, 11, 8이 있다. 학습 예제는 문서 홈이 안내하는 [https://dev.java/learn/](https://dev.java/learn/)의 현재 튜토리얼을 기준으로 했고, 도구·설치·명세는 JDK 27 문서를 기준으로 했다.

주간 변경 확인 때 다시 읽을 공식 주소:

- https://docs.oracle.com/en/java/
- https://docs.oracle.com/en/java/javase/
- https://docs.oracle.com/en/java/javase/27/
- https://docs.oracle.com/en/java/javase/27/install/overview-jdk-installation.html
- https://docs.oracle.com/en/java/javase/27/jshell/introduction-jshell.html
- https://docs.oracle.com/en/java/javase/27/docs/api/
- https://docs.oracle.com/en/java/javase/27/language/java-language-changes-release.html
- https://docs.oracle.com/en/java/javase/27/docs/specs/man/index.html
- https://www.oracle.com/java/technologies/downloads/
- https://www.oracle.com/java/technologies/javase/27-relnote-issues.html
- https://dev.java/learn/
- https://dev.java/learn/getting-started/
- https://docs.oracle.com/javase/specs/

## 파일

| 파일 | 공부하는 것 |
| --- | --- |
| [01-docs.md](01-docs.md) | Java 문서 입구, Java SE 버전, JDK 27 문서 구역 |
| [02-what-to-use.md](02-what-to-use.md) | JDK를 고르는 기준, 현재 버전과 LTS, 읽기 순서 |
| [03-install-and-run.md](03-install-and-run.md) | Oracle JDK 설치, `JAVA_HOME`, 첫 프로그램 실행 |
| [04-jshell-and-tools.md](04-jshell-and-tools.md) | JShell, `javac`, `java`, `jar`, Javadoc, 패키징 |
| [05-language-basics.md](05-language-basics.md) | 타입, 변수, 제어 흐름, 배열, `var` |
| [06-oop.md](06-oop.md) | 클래스, 상속, 인터페이스, 패키지, 레코드 |
| [07-generics-lambdas-patterns.md](07-generics-lambdas-patterns.md) | 제네릭, 람다, 패턴 매칭, 애너테이션, 예외 |
| [08-api-collections-io.md](08-api-collections-io.md) | `java.base`, 컬렉션, 스트림, 입출력, 날짜, HTTP |
| [09-concurrency-modules.md](09-concurrency-modules.md) | 가상 스레드, 모듈, jlink |
| [10-release-jvm-security.md](10-release-jvm-security.md) | JDK 27 변경, 마이그레이션, JVM, 보안, 모니터링 |
| [11-specifications.md](11-specifications.md) | 언어 명세, JVM 명세, API 명세의 역할 |

## 읽는 순서

처음이면 [02-what-to-use.md](02-what-to-use.md)에서 JDK를 고른 뒤 [03-install-and-run.md](03-install-and-run.md)로 설치하고 실행한다. 그다음 언어 노트와 API 노트를 읽고, 도구와 모듈은 필요할 때 본다. 라이선스와 OpenJDK 빌드는 이 폴더에서 펼치지 않는다.

## 펼치지 않은 범위

- 언어 명세와 JVM 명세 본문. 입구와 학습에서의 쓰임만 [11-specifications.md](11-specifications.md)에 적었다.
- API 문서의 클래스·메서드 전문. 모듈과 패키지 입구, 학습자가 먼저 쓰는 패키지만 적었다.
- 가비지 컬렉션 튜닝 가이드의 수집기별 파라미터. 소개 장만 적었다.
- Java ME, Java Card, Java EE, JavaFX 본문. 문서 홈의 이름만 적었다.
- 보안 가이드, 트러블슈팅 가이드, JMX, Flight Recorder의 하위 장 전체.
- 다운로드 파일 목록, 인증 구성 표, 라이선스 원문. 해당 페이지가 다운로드·목록·라이선스 안내인지만 적고 주소를 남겼다. 라이선스 구분은 [../openjdk-vs-oracle-java/](../openjdk-vs-oracle-java/)에 있다.

이전의 짧은 파일 `01-docs.md`, `02-jdk-27.md` 가운데 `02-jdk-27.md`는 위 학습 노트로 나뉘어 있다.
