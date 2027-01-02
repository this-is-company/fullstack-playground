# 무엇을 쓰고 어디부터 읽는가

확인일: 2027-01-02

공식 출처:

- https://docs.oracle.com/en/java/javase/27/install/overview-jdk-installation.html
- https://www.oracle.com/java/technologies/javase/jdk27-readme-downloads.html
- https://docs.oracle.com/en/java/javase/
- https://docs.oracle.com/en/java/javase/27/install/version-string-format.html
- https://dev.java/learn/getting-started/
- https://dev.java/learn/first-steps/using-ides/
- https://www.oracle.com/java/technologies/java-se-support-roadmap.html

## 개발과 실행에는 JDK를 쓴다

[설치 개요](https://docs.oracle.com/en/java/javase/27/install/overview-jdk-installation.html)는 개발하거나 실행하려면 JDK를 내려받아 설치하라고 한다. [Readme](https://www.oracle.com/java/technologies/javase/jdk27-readme-downloads.html)는 JDK를 Java 프로그램의 개발 환경으로 설명하고, `bin`에 런타임과 개발·실행·디버그·문서화 도구가 있다고 한다.

[시작 튜토리얼](https://dev.java/learn/getting-started/)은 지금 “Java”를 받는 일이 JDK를 받는 일이라고 한다. JDK는 OpenJDK 프로젝트와 Oracle이 배포한다고 적는다. 같은 페이지는 JRE를 JDK의 일부이며 OpenJDK와 Oracle이 더 이상 배포하지 않는 실행 전용 묶음으로 설명한다. JRE로는 코드를 컴파일할 수 없다고 한다. Java EE, Jakarta EE는 엔터프라이즈용 별도 묶음이며 간단한 프로그램에는 필요 없다고 한다.

설치 문서가 다루는 플랫폼은 Windows, Linux, macOS다. 지원 프로세서와 브라우저는 Oracle JDK Certified System Configurations를 보라고 설치 개요가 안내한다. JDK 27의 그 페이지는 [https://www.oracle.com/java/technologies/javase/products-doc-jdk27certconfig.html](https://www.oracle.com/java/technologies/javase/products-doc-jdk27certconfig.html)이며, 지원 로캘과 다른 버전의 인증 구성 목록으로 이어지는 목록 페이지다. 표 전체는 옮기지 않았다.

Oracle JDK와 OpenJDK 빌드 중 무엇을 받을지는 라이선스와 배포 형태가 갈린다. 그 구분은 [../openjdk-vs-oracle-java/](../openjdk-vs-oracle-java/)에 있다. 이 폴더의 설치 노트는 Oracle JDK 설치 가이드를 따른다.

## 버전을 고르는 기준

Java SE 문서 목록의 현재 버전은 JDK 27, 25, 21, 17, 11, 8이다. [지원 로드맵](https://www.oracle.com/java/technologies/java-se-support-roadmap.html)은 Java SE 8, 11, 17, 21, 25를 LTS로 적고, 확인 시점의 JDK 27을 비LTS로 적는다. 로드맵의 Premier·Extended 날짜는 상업 지원을 받는 Oracle 고객에게만 적용된다고 페이지가 밝힌다. 날짜 표 전체와 라이선스 기간은 비교 폴더에 있다.

학습과 최신 언어를 보려면 현재 릴리스인 JDK 27 문서를 연다. 오래 같은 메이저 버전을 유지해야 하면 LTS인 JDK 25 문서를 연다. 이전 메이저에서 옮길 때는 해당 버전의 마이그레이션 가이드를 본다. JDK 27 가이드의 시작은 [10-release-jvm-security.md](10-release-jvm-security.md)에 있다.

## 버전 문자열

[버전 문자열 형식](https://docs.oracle.com/en/java/javase/27/install/version-string-format.html)은 JDK 10 이후 형식을 `$FEATURE.$INTERIM.$UPDATE.$PATCH`로 적는다.

- `$FEATURE`는 기능 릴리스마다 오른다. 기능 릴리스는 6개월마다 나온다.
- `$INTERIM`은 중간 릴리스용이며, 현재 6개월 모델에서는 항상 0이다.
- `$UPDATE`는 보안 수정과 버그 수정이 있는 업데이트다. 기능 릴리스 한 달 뒤와 그 후 3개월마다 오른다. 문서의 예는 10월 업데이트가 `27.0.1`, 1월 업데이트가 `27.0.2`다.
- `$PATCH`는 긴급 패치다.

끝의 0은 문자열에서 빠진다. 기능 27, 중간 0, 업데이트 1, 패치 0이면 `27.0.1`이다. 확인 시점 OpenJDK 빌드 페이지는 `27.0.1.1`을 보여 준다. 버전을 확인할 때는 `java -version` 또는 `java --version`을 쓴다.

## 어디부터 읽는가

문서 홈은 튜토리얼을 [https://dev.java/learn/](https://dev.java/learn/)로 안내한다. 그 입구의 학습 순서는 다음과 같다.

1. 첫걸음: 첫 코드, IDE, 소스 파일 실행, JShell
2. 언어: 기본 구성, 객체 지향, 제네릭·람다·패턴 매칭, 애너테이션과 예외
3. API: 컬렉션과 스트림, 파일과 메모리 밖 데이터, 날짜와 정규식, 리플렉션, 가상 스레드
4. 구성: 모듈, jlink로 런타임과 애플리케이션 이미지
5. JVM: 핵심 도구, JFR·모니터링, 보안 도구와 가비지 컬렉션
6. 보안 기초, JavaFX

설치 없이 코드를 시험하려면 시작 튜토리얼이 [Java Playground](https://dev.java/learn/getting-started/)를 안내한다. 본격적인 개발은 JDK를 설치한 뒤 명령줄 또는 IDE로 한다.

[IDE 안내](https://dev.java/learn/first-steps/using-ides/)는 Eclipse, IntelliJ IDEA, Visual Studio Code용 Java 확장을 다룬다. 시작 튜토리얼은 큰 애플리케이션에서 IDE와 Maven, Gradle 같은 빌드 도구를 쓴다고 하고, Eclipse와 NetBeans는 오픈소스, IntelliJ IDEA는 JetBrains가 낸다고 적는다. IDE별 설치 화면은 이 노트에서 펼치지 않았다.

명령줄만으로도 학습을 시작할 수 있다. 절차는 [03-install-and-run.md](03-install-and-run.md)와 [04-jshell-and-tools.md](04-jshell-and-tools.md)에 있다.
