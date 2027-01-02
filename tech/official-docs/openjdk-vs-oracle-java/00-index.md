# OpenJDK와 Oracle Java 학습 노트

확인일: 2027-01-02

공식 출처:

- https://openjdk.org/
- https://jdk.java.net/27/
- https://www.oracle.com/java/technologies/javase/jdk-faqs.html
- https://www.oracle.com/java/technologies/javase/27-relnote-issues.html

이 폴더는 OpenJDK 빌드를 받는 곳, 설치, Oracle JDK와의 라이선스·지원·배포 차이를 다룬다. 언어와 API 사용법은 [../oracle-java/](../oracle-java/)에 있다. OpenJDK 홈도 지금 쓸 수 있는 Java 기능을 배우려면 [https://dev.java](https://dev.java)로 가라고 한다.

확인 시점의 현재 OpenJDK GA는 [jdk.java.net/27](https://jdk.java.net/27/)의 JDK 27.0.1.1이다. JDK FAQ와 지원 로드맵은 페이지가 2026-10-20에 갱신되었다고 밝힌다. FAQ와 라이선스 원문이 다르면 라이선스 원문이 맞다고 FAQ가 적는다. 이 노트는 공식 페이지의 구분을 공부용으로 요약하며, 실제 사용 조건을 판단할 때는 라이선스 원문을 연다.

주간 변경 확인 때 다시 읽을 공식 주소:

- https://openjdk.org/
- https://openjdk.org/install/
- https://openjdk.org/projects/jdk/27/
- https://openjdk.org/legal/
- https://openjdk.org/legal/gplv2+ce.html
- https://jdk.java.net/
- https://jdk.java.net/27/
- https://jdk.java.net/27/release-notes
- https://jdk.java.net/archive/
- https://www.oracle.com/java/technologies/downloads/
- https://www.oracle.com/java/technologies/javase/jdk-faqs.html
- https://www.oracle.com/java/technologies/java-se-subscription-faq.html
- https://www.oracle.com/java/technologies/java-se-support-roadmap.html
- https://www.oracle.com/downloads/licenses/no-fee-license.html
- https://www.oracle.com/downloads/licenses/oracle-javase-license.html
- https://www.oracle.com/java/technologies/javase/27-relnote-issues.html

## 파일

| 파일 | 공부하는 것 |
| --- | --- |
| [01-builds.md](01-builds.md) | OpenJDK 프로젝트, 설치 안내, JDK 27 빌드와 아카이브 |
| [02-license-and-support.md](02-license-and-support.md) | 라이선스, 무료 사용 범위, 지원과 구독 |
| [03-distribution-differences.md](03-distribution-differences.md) | 받는 곳, 설치 형태, 업데이트, 릴리스 노트가 적은 빌드 차이 |

## 무엇을 고를지 먼저 보기

언어를 배우는 일과 빌드를 고르는 일은 나눈다. 컴파일과 실행, API는 두 빌드 모두 JDK로 한다. 받을 위치와 라이선스, 설치 프로그램, 업데이트 창구가 갈린다.

- GPL로 된 생산용 OpenJDK 바이너리: [https://jdk.java.net/27/](https://jdk.java.net/27/)
- Oracle JDK 바이너리: [https://www.oracle.com/java/technologies/downloads/](https://www.oracle.com/java/technologies/downloads/)

OpenJDK 홈은 상업 라이선스의 Oracle JDK 27 바이너리가 같은 코드를 바탕으로 한다고 적고, 그 주소를 Oracle 다운로드 페이지로 안내한다. 기능이 완전히 같다는 문장은 이 홈 문구만으로 넓히지 않는다. 현재 남아 있는 차이는 JDK 27 릴리스 노트의 “Differences Between Oracle JDK and OpenJDK”에 있고, [03-distribution-differences.md](03-distribution-differences.md)에 요약했다.

## 펼치지 않은 범위

- Amber, Loom, Valhalla 등 OpenJDK 프로젝트의 본문. 홈과 프로젝트 목록의 이름만 확인했다.
- GPL, Classpath Exception, Assembly Exception, NFTC, OTN 라이선스 전문. 해당 페이지는 라이선스 고지이며 주소를 남겼다.
- 지원 로드맵의 각주와 웹 배포 기술의 세부 일정 전체. 학습에 필요한 라이선스 구분과 지원 창구만 적었다.
- 구독 가격표. 구독 FAQ에 있으나 이 노트의 초점이 아니다.
- 다운로드 페이지의 파일별 체크섬과 크기 표. 페이지가 파일 목록인지만 적었다.
- 다른 벤더의 OpenJDK 배포. 이번에 연 공식 페이지는 Oracle이 제공하는 빌드와 라이선스를 기준으로 한다.
