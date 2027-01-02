# Oracle JDK 설치와 첫 프로그램 실행

확인일: 2027-01-02

공식 출처:

- https://docs.oracle.com/en/java/javase/27/install/overview-jdk-installation.html
- https://docs.oracle.com/en/java/javase/27/install/installation-jdk-microsoft-windows-platforms.html
- https://docs.oracle.com/en/java/javase/27/install/installation-jdk-linux-platforms.html
- https://docs.oracle.com/en/java/javase/27/install/installation-jdk-macos.html
- https://docs.oracle.com/en/java/javase/27/install/installed-directory-structure-jdk.html
- https://www.oracle.com/java/technologies/downloads/
- https://dev.java/learn/getting-started/
- https://dev.java/learn/first-steps/first-java-code/launch-simple-source-code-programs/

## 설치 전에 볼 것

[설치 개요](https://docs.oracle.com/en/java/javase/27/install/overview-jdk-installation.html)는 설치 유형이 요구와 플랫폼에 따라 다르다고 한다. JDK는 Windows, Linux, macOS에 설치한다. 다운로드는 Java SE Development Kit Downloads 페이지이며, 지원 구성은 Oracle JDK Certified System Configurations를 본다. JDK 문서는 별도 다운로드다.

다운로드 입구는 [https://www.oracle.com/java/technologies/downloads/](https://www.oracle.com/java/technologies/downloads/)다. 이 페이지는 버전별 파일, 크기, 체크섬, 라이선스 문구를 나열한다. 설치 절차 자체는 아래 플랫폼 가이드에 있다. 확인 시점 페이지는 JDK 27.0.1.1과 JDK 25.0.5.1을 보여 주고, JDK 27 바이너리를 NFTC 아래 운영과 재배포에 무료로 쓸 수 있다고 적는다. 라이선스 문구의 뜻은 [../openjdk-vs-oracle-java/](../openjdk-vs-oracle-java/)에서 다룬다.

Java 프로세스가 실행 중이면 설치 디렉터리를 덮어쓰지 말라고 Windows와 macOS 가이드가 적는다.

## Windows

[Windows 설치](https://docs.oracle.com/en/java/javase/27/install/installation-jdk-microsoft-windows-platforms.html)는 64비트 Windows를 다룬다. 기본 위치는 `C:\Program Files\Java\jdk-<FEATURE>`이고, JDK 27이면 `C:\Program Files\Java\jdk-27`이다. 업데이트 `27.0.1`의 기본 위치 예는 `jdk-27.0.1`이다. 최신 JDK 27을 가리키는 정션 `C:\Program Files\Java\latest\jdk-27`이 만들어지고, 마지막 JDK 27을 제거하면 정션도 없어진다.

설치는 자체 설치 실행 파일로 한다. 가이드의 다운로드 절은 “Java SE Development Kit 11 Downloads”라는 이전 문구를 아직 적고, 파일 이름은 `jdk-27_windows-x64_bin.exe`다. 현재 파일은 위의 Java Downloads 페이지에서 받는다. 받은 뒤 크기를 다운로드 페이지와 비교하라고 한다.

- `.exe`: 관리자 권한으로 실행하고 설치 안내를 따른다. 끝나면 받은 파일을 지워 공간을 확보할 수 있다.
- `.msi` 엔터프라이즈 설치: 대화가 적고 무인 설치와 명령줄 매개변수를 지원한다. 파일 예는 `jdk-27_windows-x64_bin.msi`다.
- 명령줄: 관리자 프롬프트에서 `msiexec.exe /i jdk-27_windows-x64_bin.msi`, 무인 설치는 `/qn`을 쓴다. 로그는 `/L`로 남긴다.
- `.exe` 무인 설치: `jdk-27_windows-x64_bin.exe /s`. 기본으로 모두 설치되므로 `ADDLOCAL`은 필요 없다고 한다.

설치 중 `C:\Program Files\Common Files\Oracle\Java\javapath\`에 `java.exe`, `javaw.exe`, `javac.exe`, `jshell.exe`가 복사된다. 또는 JDK의 `bin`에서 직접 실행할 수 있다. 제거는 제어판의 프로그램 추가/제거, 또는 `MsiExec.exe /X{UninstallString}`이다. UninstallString은 레지스트리 `HKEY_LOCAL_MACHINE\Software\Microsoft\Windows\CurrentVersion\Uninstall`에서 `jdk-27`을 찾아 확인한다.

## Linux

[Linux 설치](https://docs.oracle.com/en/java/javase/27/install/installation-jdk-linux-platforms.html)는 아카이브, Debian 패키지, 내려받은 RPM, Oracle Linux 저장소 RPM을 다룬다.

아카이브는 현재 사용자만의 JDK를 아무 위치에나 둘 수 있지만, 일부 기능은 직접 맞춰야 할 수 있다. `/opt`처럼 시스템 위치에 두려면 root가 필요하고, 권한이 없으면 홈 디렉터리에 푼다. 같은 이름의 `jdk-27...` 디렉터리가 있으면 같은 이름 파일을 덮어쓴다. 아카이브 설치는 Preferences API의 시스템 저장소를 만들지 않으므로, 필요하면 `/etc/.java/.systemPrefs` 또는 설치 디렉터리의 `.systemPrefs`를 둔다.

Debian 패키지와 내려받은 RPM은 시스템 전체에 설치하며 root가 필요하다. 같은 기능 릴리스는 한 버전만 설치할 수 있고, 새 업데이트를 설치하면 이전 업데이트가 바뀐다. RPM은 alternatives에 `java`, `javac`를 등록한다. 일반 Linux용 RPM 이름은 `jdk-27`이고, Oracle Linux용은 `jdk-27-headless`와 `jdk-27-headful`로 나뉜다. Oracle Linux 저장소는 OL7 이상에서 패키지 관리자가 받으며, 별도 RPM 다운로드가 필요 없다. 설치 디렉터리 예는 `/usr/lib/jvm/jdk-27-oracle-<ARCH>`다.

설치 뒤 `java -version`으로 기본 JDK를 확인한다. 특정 `java`를 제공하는 RPM은 `rpm -q --whatprovides java`로 본다.

## macOS

[macOS 설치](https://docs.oracle.com/en/java/javase/27/install/installation-jdk-macos.html)의 설치 위치는 `/Library/Java/JavaVirtualMachines/jdk-27.jdk`다. 문서는 x64용 `.dmg` 또는 `.tar.gz`와 aarch64용 파일을 적지만, 확인 시점 Java Downloads 페이지의 JDK 27 macOS 항목은 ARM64 아카이브와 DMG만 보여 준다. 받을 파일은 다운로드 페이지의 현재 목록을 따른다.

`.dmg`를 열고 `.pkg`를 실행한 뒤 Continue, Install, 관리자 암호를 입력한다. 명령줄의 기본 JDK는 `java -version`으로 본다. 다른 버전은 전체 경로나 `java_home`을 쓴다. 예는 `/usr/libexec/java_home -v 27 --exec javac -version`이다. 제거는 관리자 권한으로 `/Library/Java/JavaVirtualMachines` 아래 해당 `.jdk` 디렉터리를 지운다. `/usr/bin`의 Java 도구는 시스템 소프트웨어이므로 지우지 말라고 한다. `JAVA_HOME` 예는 `export JAVA_HOME=$(/usr/libexec/java_home -v 27)`이다.

## 설치 뒤 디렉터리

[디렉터리 구조](https://docs.oracle.com/en/java/javase/27/install/installed-directory-structure-jdk.html)가 적는 위치는 다음과 같다.

| 경로 | 내용 |
| --- | --- |
| 설치 루트 | Copyright, README, Release |
| `bin` | 실행 파일과 명령줄 실행기 |
| `conf` | 개발자·배포자가 고치는 `.properties`, `.policy` 등 |
| `lib` | 런타임 내부 파일. 고치지 말라고 한다 |
| `jmods` | 컴파일된 모듈 정의 |
| `legal` | 모듈별 저작권과 라이선스 |
| `lib/src.zip` | 플랫폼 소스 |
| `include` | JNI와 JVM 디버거용 C 헤더 |

macOS의 실제 루트는 `.../jdk-....jdk/Contents/Home`이다. 같은 기능 릴리스의 업데이트를 설치하면 기존 업데이트를 지우고 새 업데이트를 설치한다. JDK 27과 JDK 11처럼 다른 기능 릴리스는 함께 둘 수 있다.

## 명령줄에서 JDK 찾기

학습 튜토리얼은 아카이브를 푼 뒤 `JAVA_HOME`을 JDK 루트로, `PATH` 앞에 `bin`을 두라고 한다. 확인은 `java -version`이다. Windows에서 `java`를 찾지 못하면 `'java' is not recognized`가 나고, Unix에서는 `java: Command not found`가 난다. 그때는 `bin`의 전체 경로로 실행하거나 `PATH`를 고친다.

Linux 아카이브 예:

```bash
tar xzf openjdk-or-jdk-archive.tar.gz
export JAVA_HOME=/home/javauser/jdk/jdk-27
export PATH="$JAVA_HOME/bin:$PATH"
java -version
```

macOS 아카이브를 직접 푼 경우 튜토리얼의 `JAVA_HOME` 예는 `.../jdk-27.jdk/Contents/Home`이다. 공식 설치 프로그램으로 설치했다면 macOS 가이드의 `java_home`을 쓴다.

## 첫 프로그램

[시작 튜토리얼](https://dev.java/learn/getting-started/)의 첫 파일은 `MyFirstJavaApp.java`다. 파일 이름은 관례상 대문자로 시작하고, 워드 프로세서가 아닌 일반 텍스트로 저장한다.

```java
void main() {
    IO.println("Hello, World!");
}
```

Java SE 11부터 `.java` 파일을 직접 실행할 수 있고, Java SE 22부터 여러 파일로 나눈 프로그램도 실행할 수 있다고 한다. 실행은 다음과 같다.

```bash
java MyFirstJavaApp.java
```

성공하면 `Hello, World!`가 나온다. `.java`를 빼고 `java MyFirstJavaApp`만 쓰면 클래스를 찾지 못했다는 오류가 날 수 있다고 튜토리얼이 적는다. 세미콜론이 빠지면 컴파일러가 줄 번호와 함께 `';' expected`를 보여 준다. 초기화하지 않은 변수를 쓰면 `might not have been initialized`가 난다.

입력을 받는 다음 예도 같은 방식으로 실행한다.

```java
void main() {
    IO.println("Hello world!");
    var name = IO.readln("What is your name? ");
    IO.println("Hello " + name);
}
```

[소스 프로그램 실행](https://dev.java/learn/first-steps/first-java-code/launch-simple-source-code-programs/)은 전통적인 `public static void main(String[] args)`가 있는 단일 파일도 `java HelloWorld.java`로 실행한다고 한다. 인자는 파일 이름 뒤에 붙인다. 여러 파일 프로그램은 패키지와 같은 디렉터리에 소스가 있어야 실행기가 찾아 컴파일한다.

전통적인 컴파일 후 실행은 다음과 같다. 도구 설명은 [04-jshell-and-tools.md](04-jshell-and-tools.md)에 있다.

```bash
javac HelloWorld.java
java HelloWorld
```

큰 프로젝트는 IDE와 빌드 도구로 이 단계를 다룬다.
