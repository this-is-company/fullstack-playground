# 설치

확인일: 2027-01-02

공식 출처:

- https://maven.apache.org/install.html
- https://maven.apache.org/download.cgi
- https://maven.apache.org/guides/getting-started/maven-in-five-minutes.html
- https://maven.apache.org/guides/getting-started/windows-prerequisites.html
- https://maven.apache.org/

## 먼저 확인할 것

설치 페이지는 JDK가 있어야 한다고 적는다. `JAVA_HOME`을 JDK 설치 경로로 두거나, `java` 실행 파일을 `PATH`에 둔다. 확인 시점의 안정판 3.10.3은 JDK 8 이상을 요구하고, 최근 JDK면 충분하다고 한다.

Windows에서는 Windows Prerequisites 페이지를 본다. JDK를 설치한 뒤 `java -version`이 기대한 버전을 보여야 한다. Maven은 설치 프로그램이 없고 ZIP을 풀어 쓴다. 방화벽이나 백신 프로그램이 Java의 인터넷 연결을 막으면 의존성 다운로드가 실패할 수 있으므로, 예외를 추가해야 할 수 있다.

## 어떤 버전을 받는가

다운로드 페이지(확인일 기준)의 구분은 다음과 같다.

| 구분 | 버전 | 실행 JDK | 메모 |
| --- | --- | --- | --- |
| 현재 안정 | 3.10.3 | JDK 8+ | 모든 사용자에게 권장. 툴체인으로 1.3 등 대상 버전 빌드 가능 |
| 이전 안정 | 3.9.16 | JDK 8+ | 유지 중이지만 3.10.3으로 올리라고 안내 |
| 미리보기 | 4.0.0-rc-7 | JDK 17+ | 운영 사용에 안전하지 않음. 툴체인으로 8 등 대상 버전 빌드 가능 |

Maven Daemon은 별도 배포다. 확인 시점 현재판은 1.1.0, 미리보기는 2.0.0-rc-3이다.

바이너리 tar.gz 또는 zip을 고른다. 소스를 직접 빌드할 때만 source 아카이브를 쓴다. 손상된 다운로드를 막으려면 SHA-512 체크섬과 `.asc` 서명을 Apache Maven 개발자의 공개 KEYS와 대조하라고 페이지가 강조한다.

## 바이너리 설치

운영체제와 관계없이 아카이브를 풀고 `bin` 디렉터리를 `PATH`에 넣는다. 설치 페이지의 단계는 다음과 같다.

1. 바이너리 배포 아카이브를 받는다.
2. 원하는 디렉터리에 푼다. `unzip apache-maven-3.10.3-bin.zip` 또는 `tar xzvf apache-maven-3.10.3-bin.tar.gz`.
3. 만들어진 `apache-maven-3.10.3`의 `bin`을 `PATH`에 추가한다.
4. 새 셸에서 `mvn -v`로 확인한다.

성공하면 대략 다음처럼 보인다. 페이지의 예는 3.10.3이다.

```
Apache Maven 3.10.3 (4234abdc589185140e07bdddc1df8641e20288df)
Maven home: /opt/apache-maven-3.10.3
Java version: 21.0.12.1, vendor: Ubuntu, runtime: /usr/lib/jvm/java-21-openjdk-arm64
Default locale: en, platform encoding: UTF-8, time zone: Etc/UTC
OS name: "linux", version: "7.0.0-1013-oracle", arch: "aarch64", family: "unix"
```

5분 가이드의 `mvn --version` 예는 3.10.0이라, 설치 페이지와 버전 숫자가 다르다. 설치가 맞는지는 자신이 받은 배포본의 버전이 찍히는지로 본다.

Windows에서는 Maven을 소스 코드 한가운데 풀지 말고, `${maven.home}\bin`을 `PATH`에 넣는다. 실행 파일은 `mvn.cmd`다.

## 패키지 관리자

설치 페이지가 안내하는 명령이다.

macOS:

```
brew install maven
sdk install maven
sudo port install maven3
```

Linux (배포판 관리자에 따라):

```
sudo apt install maven
sudo dnf install maven
sudo yum install maven
```

Windows:

```
choco install maven
scoop install main/maven
```

패키지 관리자가 주는 버전은 공식 다운로드 페이지의 3.10.3과 다를 수 있다. `mvn -v`로 실제 버전을 확인한다.

## 설치 다음에 할 일

캐시 위치를 바꾸거나 HTTP 프록시 뒤에 있으면 [설정 가이드](https://maven.apache.org/guides/mini/guide-configuring-maven.html)를 본다. 프로젝트가 특정 Maven 버전을 쓰게 하려면 [Maven Wrapper](https://maven.apache.org/wrapper/)를 본다. 둘 다 [11-settings-and-config.md](11-settings-and-config.md)와 [15-command-line.md](15-command-line.md)에 정리했다.

## 이 노트에서 펼치지 않은 공식 페이지

- Maven 릴리스 히스토리와 3.0.4 이전 레거시 아카이브 목록.
- Maven Daemon의 플랫폼별 아카이브 표 전체. 다운로드 위치만 적었다.
- Maven 4 설치 후 마이그레이션 절차. [16-maven-4-for-learners.md](16-maven-4-for-learners.md)에 학습자용 차이만 적었다.
