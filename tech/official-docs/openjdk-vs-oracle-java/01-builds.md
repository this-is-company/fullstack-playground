# OpenJDK 빌드를 받는 곳

확인일: 2027-01-01

공식 출처:

- https://openjdk.org/
- https://openjdk.org/install/
- https://jdk.java.net/
- https://jdk.java.net/27/
- https://www.oracle.com/java/technologies/downloads/
- https://dev.java

## 프로젝트 홈

[OpenJDK](https://openjdk.org/)는 Java 플랫폼과 관련 프로젝트의 오픈소스 구현을 협업하는 곳이다. 홈은 최신 오픈소스 JDK를 내려받아 설치하라고 안내하며, Oracle의 무료 GPL 라이선스 프로덕션용 OpenJDK JDK 27 바이너리(Linux, macOS, Windows)는 [https://jdk.java.net/27/](https://jdk.java.net/27/)에 있고, 같은 코드를 바탕으로 한 Oracle의 상업 라이선스 JDK 27 바이너리는 따로 있다고 적는다. 상업 라이선스 다운로드 페이지는 [https://www.oracle.com/java/technologies/downloads/](https://www.oracle.com/java/technologies/downloads/)이다.

홈은 커뮤니티의 주요 프로젝트로 Amber, Babylon, Leyden, Loom, Panama, Valhalla와 다음 Java 플랫폼·JDK를 소개한다. 지금 쓸 수 있는 Java 기능을 배우려면 [https://dev.java](https://dev.java)로 가라고 한다. 이 주소는 OpenJDK 홈이 직접 연결한 학습 입구다. 프로젝트별 본문은 이 노트에서 펼치지 않았다.

## 설치 안내

[설치 안내](https://openjdk.org/install/)는 JDK 9 이후 Oracle의 OpenJDK 바이너리가 jdk.java.net의 릴리스별 페이지에 `.tar.gz` 또는 `.zip`으로 있다고 적는다. 문서가 예로 든 추출 명령은 다음과 같다.

```bash
tar xvf openjdk-13*_bin.tar.gz
unzip openjdk-13*_bin.zip
```

JDK 8은 Debian/Ubuntu에서 `openjdk-8-jre` 또는 개발용이면 `openjdk-8-jdk`를, Fedora/Oracle Linux/RHEL 계열에서는 `java-1.8.0-openjdk` 또는 `java-1.8.0-openjdk-devel`을 설치하는 예가 있다. JDK 7과 JDK 6에도 비슷한 패키지 예가 있다.

## JDK 27 GA 빌드

[jdk.java.net/27](https://jdk.java.net/27/)은 OpenJDK JDK 27.0.1.1 GA 릴리스 빌드 페이지다. Java SE 27 플랫폼의 구현을 GNU General Public License version 2 with the Classpath Exception으로 제공한다. 확인 시점 빌드 표에는 Linux/AArch64, Linux/x64, macOS/AArch64의 tar.gz와 Windows/x64의 zip이 있다. 페이지는 Features, Release notes, API Javadoc으로 연결하고, 각 빌드에 기능과 변경을 적은 릴리스 노트가 따른다고 한다.

OpenJDK 빌드와 Oracle JDK 빌드를 고를 때는 받을 위치와 라이선스가 갈린다. 라이선스와 지원은 [02-license-and-support.md](02-license-and-support.md)에 있다.
