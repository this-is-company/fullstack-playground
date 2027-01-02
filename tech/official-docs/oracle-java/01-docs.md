# Oracle Java 문서 입구

확인일: 2027-01-02

공식 출처:

- https://docs.oracle.com/en/java/
- https://docs.oracle.com/en/java/javase/
- https://docs.oracle.com/en/java/javase/27/
- https://docs.oracle.com/en/java/javase/27/related-resources.html

## Java 문서 홈

[Java Documentation](https://docs.oracle.com/en/java/)은 Oracle Java 문서의 입구다. 코드 샘플, 튜토리얼, 개발자 가이드, API 문서를 안내한다.

홈은 문서를 다음으로 나눈다.

| 구역 | 문서가 적는 범위 |
| --- | --- |
| Java SE | 데스크톱과 서버에서 Java 애플리케이션을 개발하고 배포한다. 라이선스 정보, 기술 문서, 구성 요소 문서로 이어진다. |
| Java ME Embedded | 무선 모듈, 산업 제어, 센서처럼 자원이 제한된 장치용이다. |
| Oracle Java SE Embedded와 ARM용 JDK | 네트워크 장치용 런타임 문서다. |
| Java Card | 스마트 카드처럼 메모리와 처리 능력이 매우 작은 장치용이다. |
| Java EE | 다계층 엔터프라이즈 애플리케이션용 API와 런타임이다. |

이 폴더는 Java SE를 따라간다. Embedded, Java Card, Java EE 본문은 열지 않았다. Java SE 홈의 라이선스 정보 링크는 제품 라이선스, 상업 기능, LIUM, Readme, 릴리스 노트, 데이터 수집 안내를 가리킨다. 라이선스를 고르는 일은 [../openjdk-vs-oracle-java/](../openjdk-vs-oracle-java/)에서 다룬다.

## Java SE 버전 목록

[Java SE Documentation](https://docs.oracle.com/en/java/javase/)은 확인 시점에 현재 버전을 JDK 27, 25, 21, 17, 11, 8로 적는다. Sustaining Support 목록에는 JDK 26, 24, 23, 22, 20, 19, 18, 16, 15, 14, 13, 12, 10, 9, 7이 있다.

특정 릴리스의 설치와 명세는 그 버전 문서 홈에서 본다. 새로 배우는 학습자는 현재 문서 홈인 JDK 27과, 장기 지원을 고를 때는 JDK 25 문서를 연다. 버전을 고르는 기준은 [02-what-to-use.md](02-what-to-use.md)에 있다.

## JDK 27 문서 홈

[JDK 27 Documentation](https://docs.oracle.com/en/java/javase/27/)은 문서를 다음 구역으로 모은다.

| 구역 | 문서 홈이 연결하는 것 |
| --- | --- |
| Overview | Read Me, Release Notes, What's New, Migration Guide, JDK 다운로드, 설치 가이드, 버전 문자열 형식 |
| Tools | JDK 도구 명세, JShell 사용자 가이드, JavaDoc 가이드, 패키징 도구 가이드 |
| Language and Libraries | 언어 업데이트, 코어 라이브러리, HTTP Client, Java 튜토리얼, 모듈형 JDK, Flight Recorder API, 국제화 |
| Specifications | API 문서, 언어 명세, JVM 명세, 보안 알고리즘 이름, JAR, JNI, JVM TI, 직렬화, JDWP, 문서 주석 명세 |
| Security | 보안 코딩 가이드라인, 보안 가이드 |
| HotSpot Virtual Machine | JVM 가이드, 가비지 컬렉션 튜닝 |
| Manage and Troubleshoot | 트러블슈팅, 모니터링과 관리, JMX |
| Client Technologies | JavaFX, 접근성 가이드 |

언어를 배우는 튜토리얼은 문서 홈이 [https://dev.java/learn/](https://dev.java/learn/)로 안내한다. JDK 문서 홈의 Java Tutorials 항목도 이 주소로 연결된다.

Overview의 What's New는 확인 시점에 [JDK 27 Release Notes](https://www.oracle.com/java/technologies/javase/27-relnote-issues.html)의 `#NewFeature`로 연결된다. Release Notes는 [통합 릴리스 노트](https://www.oracle.com/java/technologies/javase/27all-relnotes.html)로 연결된다. Read Me는 [JDK 27 Readme](https://www.oracle.com/java/technologies/javase/jdk27-readme-downloads.html)다. 다운로드는 [Java Downloads](https://www.oracle.com/java/technologies/downloads/)다. 다운로드 페이지는 파일과 라이선스 문구를 나열하는 페이지이며, 설치 절차는 설치 가이드에 있다.

[관련 자료](https://docs.oracle.com/en/java/javase/27/related-resources.html)는 Java SE 개요, 구성 요소, 제품 개요, 학습, [dev.java](https://dev.java), Oracle Java 블로그, [inside.java](https://inside.java/)를 안내한다. 블로그와 inside.java 본문은 이 노트에서 펼치지 않았다.

## Readme가 적는 JDK 구성

[JDK 27 Readme](https://www.oracle.com/java/technologies/javase/jdk27-readme-downloads.html)는 JDK를 Java 언어로 애플리케이션과 구성 요소를 만드는 개발 환경으로 설명한다. 개발, 테스트, 모니터링 도구가 들어 있다고 한다. `bin`에는 런타임과 도구, `conf`에는 권한·보안 알고리즘 같은 설정, `include`에는 JNI와 디버거용 C 헤더, `jmods`에는 jlink가 쓰는 컴파일된 모듈, `legal`에는 모듈별 라이선스와 제3자 고지가 있다. 설치 안내는 문서 사이트를 보라고 하고, API 문서는 명세를 짧게 설명하며 코드 예제에 초점을 두지 않는다고 적는다.
