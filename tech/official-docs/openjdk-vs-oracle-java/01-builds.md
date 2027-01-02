# OpenJDK 빌드를 받고 설치하기

확인일: 2027-01-02

공식 출처:

- https://openjdk.org/
- https://openjdk.org/install/
- https://openjdk.org/projects/jdk/27/
- https://jdk.java.net/
- https://jdk.java.net/25/
- https://jdk.java.net/26/
- https://jdk.java.net/27/
- https://jdk.java.net/27/release-notes
- https://jdk.java.net/archive/
- https://dev.java/learn/getting-started/

## 프로젝트 홈

[OpenJDK](https://openjdk.org/)는 Java 플랫폼과 관련 프로젝트의 오픈소스 구현을 협업하는 곳이다. 홈은 최신 오픈소스 JDK를 내려받아 설치하라고 안내한다. Oracle의 무료 GPL 라이선스 생산용 OpenJDK JDK 27 바이너리(Linux, macOS, Windows)는 [https://jdk.java.net/27/](https://jdk.java.net/27/)에 있고, 같은 코드를 바탕으로 한 Oracle의 상업 라이선스 JDK 27 바이너리는 [Oracle 다운로드 페이지](https://www.oracle.com/java/technologies/downloads/)에 따로 있다고 적는다.

홈은 커뮤니티의 주요 프로젝트로 Amber(언어 기능), Babylon, Leyden, Loom(가벼운 동시성), Panama, Valhalla와 다음 Java 플랫폼·JDK를 소개한다. 지금 쓸 수 있는 기능을 배우려면 [dev.java](https://dev.java)로 가라고 한다. JDK 자체를 고치려면 코드를 보고, 저장소를 복제하고, 패치를 내는 길을 안내한다. 프로젝트별 본문은 펼치지 않았다.

[JDK 27 프로젝트](https://openjdk.org/projects/jdk/27/)는 이 릴리스가 JSR 402로 정해진 Java SE 27의 참조 구현이라고 한다. 기능과 일정은 JEP 절차로 추적했고, 릴리스는 JDK Release Process(JEP 3)로 만들었다고 한다. GA는 2026-09-15다. 페이지는 Oracle의 GPL 생산용 바이너리를 안내하고, 다른 벤더 바이너리는 곧 이어진다고 적는다. 기능 목록은 G1 기본값, TLS 1.3 포스트퀀텀 하이브리드 키 교환, Lazy Constants, 기본 타입 패턴, 구조적 동시성, 압축 객체 헤더, JFR 데이터 가림, Vector API, PEM 인코딩이다.

## 빌드 목록 페이지

[jdk.java.net](https://jdk.java.net/)은 Oracle의 JDK 빌드 입구다. 확인 시점 제목은 Early access로 JDK 29, JDK 28, JavaFX 28, Jextract, Leyden, Loom, Valhalla를 보여 주고, 아래로 Java SE 27부터 Java SE 7까지 연결한다. 학습 안내로 dev.java를, Oracle JDK와 엔터프라이즈 제품은 Oracle JDK Download 페이지를 보라고 한다.

[시작 튜토리얼](https://dev.java/learn/getting-started/)도 최신 JDK를 받는 한 페이지로 jdk.java.net을 안내한다. 그 페이지에서 Ready for use 버전을 고르면 필요한 플랫폼 파일을 받는다고 한다. 튜토리얼이 적은 플랫폼은 Linux/AArch64, Linux/x64, macOS/x64, macOS/AArch64, Windows/x64다. 다만 확인 시점 [jdk.java.net/27](https://jdk.java.net/27/)의 빌드 표에는 Linux/AArch64, Linux/x64, macOS/AArch64, Windows/x64만 있다. macOS/x64는 그 표에 없다. 받을 파일은 빌드 페이지의 현재 표를 따른다.

## JDK 27 GA 빌드

[jdk.java.net/27](https://jdk.java.net/27/)은 OpenJDK JDK 27.0.1.1 GA 릴리스 빌드 페이지다. Java SE 27 플랫폼의 구현을 GNU General Public License version 2 with the Classpath Exception으로 제공한다고 밝힌다. 페이지는 Features, Release notes, API Javadoc으로 연결한다. Features는 OpenJDK 프로젝트의 JDK 27로, API Javadoc은 Oracle 문서의 API로 연결된다.

| 플랫폼 | 형식 |
| --- | --- |
| Linux / AArch64 | tar.gz |
| Linux / x64 | tar.gz |
| macOS / AArch64 | tar.gz |
| Windows / x64 | zip |

각 파일에는 크기와 sha256이 있다. 내려받기 어려우면 `download-help@openjdk.org`로 연락하라고 한다. 페이지는 각 빌드에 기능과 변경을 적은 릴리스 노트가 따른다고 한다. 소스 코드는 지식재산 보호가 제한된 나라에서는 허가된 나라 목록에 있을 때만 받을 수 있다고 적는다.

[27.0.1.1 릴리스 노트](https://jdk.java.net/27/release-notes)의 날짜는 2026-11-17이고, 전체 버전 문자열은 `27.0.1.1+4`다. 시간대 데이터는 2026e다. 노트는 런타임을 Critical Patch Update마다 올리라고 하고, 다음 CPU 예정일인 2027-01-19 이후에는 이 버전을 쓰지 말라고 한다. 수정 목록의 예는 시간대 이름 정렬이다. Kerberos 교차 영역 검사 변경도 적혀 있다.

## 지난 빌드

[jdk.java.net/25](https://jdk.java.net/25/)와 [jdk.java.net/26](https://jdk.java.net/26/)은 해당 JDK가 대체되었다고 하고, 현재 버전은 jdk.java.net을 보라고 한다. 최신 보안 수정이 없고 운영에 권하지 않는 이전 릴리스는 OpenJDK Archive에 남아 있다고 한다.

[아카이브](https://jdk.java.net/archive/)는 GPLv2 with Classpath Exception으로 배포된 이전 GA 빌드의 보관 페이지다. 페이지는 이 옛 버전이 오래된 시스템의 문제를 디버그하도록 제공되며, 최신 보안 패치가 없고 운영에 권하지 않는다고 경고한다. 파일 목록 전체는 옮기지 않았다.

언어와 API를 배우는 현재 문서는 JDK 27 또는 필요한 LTS 문서다. 학습 노트는 [../oracle-java/](../oracle-java/)에 있다.

## 설치 안내

[설치 안내](https://openjdk.org/install/)는 JDK 9 이후 Oracle의 OpenJDK 바이너리가 jdk.java.net의 릴리스별 페이지에 `.tar.gz` 또는 `.zip`으로 있다고 적는다. 문서가 예로 든 추출 명령은 다음과 같다. 예제의 버전 숫자는 문서에 적힌 JDK 13이다. 현재 파일 이름은 27 페이지의 빌드 이름을 쓴다.

```bash
tar xvf openjdk-13*_bin.tar.gz
unzip openjdk-13*_bin.zip
```

푼 뒤에는 `bin`이 있는 디렉터리를 쓰도록 `PATH`를 맞추고 `java -version`으로 확인한다. 학습 튜토리얼의 `JAVA_HOME`과 `PATH` 설정은 [../oracle-java/03-install-and-run.md](../oracle-java/03-install-and-run.md)와 같은 방식이다. OpenJDK 설치 안내 자체는 아카이브를 푸는 단계까지를 적는다.

같은 설치 안내는 JDK 8, 7, 6에 대해 Debian/Ubuntu와 Fedora/Oracle Linux/RHEL 계열의 패키지 이름을 예로 든다. 개발용이면 JDK 패키지, 실행만이면 JRE 패키지라는 구분이다. 현재 학습과 개발은 최신 OpenJDK 또는 필요한 현재 릴리스를 받는다. 옛 패키지 예는 그 페이지의 해당 절을 연다.

BSD 포트는 설치 안내가 BSD 포팅 프로젝트 위키를 가리킨다. 그 위키 본문은 펼치지 않았다.

## 받은 뒤

`java -version`의 출력 형식은 Oracle JDK와 다르다. 그 차이와 라이선스는 [03-distribution-differences.md](03-distribution-differences.md)와 [02-license-and-support.md](02-license-and-support.md)에 있다. 첫 프로그램 실행과 JShell은 OpenJDK 빌드에서도 같은 JDK 도구로 한다.
