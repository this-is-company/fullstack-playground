# 배포와 빌드의 차이

확인일: 2027-01-02

공식 출처:

- https://openjdk.org/
- https://jdk.java.net/27/
- https://www.oracle.com/java/technologies/downloads/
- https://www.oracle.com/java/technologies/javase/27-relnote-issues.html
- https://docs.oracle.com/en/java/javase/27/install/overview-jdk-installation.html
- https://openjdk.org/install/
- https://www.oracle.com/java/technologies/java-se-support-roadmap.html
- https://www.oracle.com/java/technologies/javase/jdk-faqs.html

## 받는 곳

| 빌드 | 받는 곳 | 그 페이지가 밝히는 라이선스 |
| --- | --- | --- |
| Oracle이 제공하는 OpenJDK JDK 27.0.1.1 | https://jdk.java.net/27/ | GPLv2 with the Classpath Exception |
| Oracle JDK 27.0.1.1 | https://www.oracle.com/java/technologies/downloads/ | Oracle No-Fee Terms and Conditions |

OpenJDK 홈은 두 바이너리를 나란히 안내하고, 상업 라이선스 바이너리가 같은 코드를 바탕으로 한다고 적는다. 다운로드 페이지와 jdk.java.net은 파일 목록 페이지다. 설치 명령은 각 설치 문서를 본다. Oracle JDK 설치는 [../oracle-java/03-install-and-run.md](../oracle-java/03-install-and-run.md), OpenJDK 아카이브 설치는 [01-builds.md](01-builds.md)에 있다.

확인 시점 다운로드 페이지의 JDK 27 파일은 Linux ARM64·x64의 tar.gz와 RPM, Linux x64의 deb, macOS ARM64의 tar.gz와 dmg, Windows x64의 zip·exe·msi다. OpenJDK 27 페이지의 파일은 Linux와 macOS AArch64의 tar.gz, Windows x64의 zip이다. Oracle JDK 쪽 목록에 설치 프로그램과 Linux 패키지가 더 있다.

## 릴리스 노트가 적은 현재 차이

[JDK 27 릴리스 노트](https://www.oracle.com/java/technologies/javase/27-relnote-issues.html)는 Oracle JDK와 OpenJDK 바이너리를 가능한 한 가깝게 만드는 것이 목표라고 하면서, 남은 차이를 다음과 같이 적는다.

- Oracle JDK는 `msi`, `rpm`, `deb` 같은 설치 프로그램을 제공한다. 설치 프로그램은 바이너리를 둘 뿐 아니라 업데이트 규칙을 담고, Windows에서 `JAVA_HOME` 같은 환경 변수를 맞추거나 `.jar`를 `java`로 여는 파일 연결을 하기도 한다. OpenJDK는 압축 아카이브(`tar.gz` 또는 `zip`)로만 제공된다.
- Usage Logging은 Oracle JDK에만 있다.
- Oracle JDK는 제3자 암호 제공자가 JCE Code Signing Certificate로 서명되어야 한다. OpenJDK는 서명되지 않은 제3자 암호 제공자를 계속 허용한다.
- `java -version` 출력이 다르다. Oracle JDK는 `java`와 Oracle 식별자를 보여 주고, OpenJDK는 `OpenJDK`를 보여 주며 Oracle 식별자를 넣지 않는다.
- Oracle JDK는 Oracle No-Fee Terms and Conditions License로, OpenJDK는 GPLv2 with Classpath Exception으로 배포된다. 각 빌드에 들어 있는 라이선스 파일이 다르다.
- FreeType은 Oracle JDK에서 FreeType 라이선스로, OpenJDK에서 GPLv2로 배포된다. `\legal\java.desktop\freetype.md`의 내용이 다르다.
- Oracle JDK는 Java 컵과 증기 아이콘을, OpenJDK는 Duke 아이콘을 쓴다.
- Oracle JDK 소스에는 “ORACLE PROPRIETARY/CONFIDENTIAL. Use is subject to license terms.”가 있고, OpenJDK와 함께 배포되는 소스는 GPL 조건을 가리킨다.

이 목록은 JDK 27 릴리스 노트가 적은 현재 차이다. 라이선스 조건의 자세한 구분은 [02-license-and-support.md](02-license-and-support.md)에 있다.

## 업데이트와 지원 창구

OpenJDK 빌드 페이지는 생산용 오픈소스 빌드를 제공하고, 업데이트 릴리스 노트가 수정 내용을 적는다. 27.0.1.1 노트는 다음 Critical Patch Update 뒤에는 그 버전을 쓰지 말라고 한다. 지난 OpenJDK 빌드는 아카이브에 남지만 최신 보안 패치가 없다.

Oracle JDK 다운로드 페이지는 JDK 27이 2027년 3월에 JDK 28로 대체될 때까지 NFTC 조건으로 업데이트를 받는다고 한다. 지원 로드맵의 Premier·Extended 날짜는 상업 지원 고객에게만 적용되고, Oracle OpenJDK의 제공과 커뮤니티 지원은 jdk.java.net에 따로 적힌다고 한다. 장기 지원과 My Oracle Support는 Java SE Universal Subscription의 범위라고 구독 FAQ가 설명한다.

학습용으로 최신 패치가 있는 현재 빌드를 쓰면 된다. 조직에서 지원 계약, 설치 프로그램, 장기 업데이트가 필요하면 위 창구와 라이선스를 기준으로 고른다.

## 문서와 학습

언어, 도구, API, 설치 가이드의 본문은 Oracle Java 문서와 dev.java에 있다. OpenJDK 빌드 페이지는 Features, Release notes, API Javadoc으로 연결할 뿐, 별도의 언어 매뉴얼을 두지 않는다. 사용법 노트는 [../oracle-java/](../oracle-java/)를 본다.
