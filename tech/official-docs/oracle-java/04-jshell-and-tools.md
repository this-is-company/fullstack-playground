# JShell과 기본 JDK 도구

확인일: 2027-01-02

공식 출처:

- https://docs.oracle.com/en/java/javase/27/jshell/introduction-jshell.html
- https://docs.oracle.com/en/java/javase/27/docs/specs/man/index.html
- https://docs.oracle.com/en/java/javase/27/docs/specs/man/java.html
- https://docs.oracle.com/en/java/javase/27/docs/specs/man/javac.html
- https://docs.oracle.com/en/java/javase/27/docs/specs/man/jshell.html
- https://docs.oracle.com/en/java/javase/27/docs/specs/man/jar.html
- https://docs.oracle.com/en/java/javase/27/javadoc/javadoc-tool.html
- https://docs.oracle.com/en/java/javase/27/jpackage/packaging-overview.html
- https://dev.java/learn/first-steps/first-java-code/jshell-tool/
- https://dev.java/learn/jvm/core-tools/

## 도구 목록

[JDK 27 도구 명세](https://docs.oracle.com/en/java/javase/27/docs/specs/man/index.html)는 학습자가 자주 쓰는 도구를 다음처럼 설명한다.

| 도구 | 하는 일 |
| --- | --- |
| `javac` | 클래스와 인터페이스 정의를 읽어 바이트코드 클래스 파일로 컴파일한다 |
| `java` | Java 애플리케이션을 시작한다 |
| `jar` | 클래스와 리소스 아카이브를 만들고 다룬다 |
| `javadoc` | 소스의 문서 주석에서 API 문서 HTML을 만든다 |
| `jshell` | 선언, 문장, 식을 REPL로 평가한다 |
| `javap` | 클래스 파일을 디스어셈블한다 |
| `jdeps` | 의존성을 분석한다 |
| `jdeprscan` | 폐기 예정 API 사용을 찾는다 |
| `jlink` | 모듈과 의존성으로 사용자 런타임 이미지를 만든다 |
| `jpackage` | 자체 포함 Java 애플리케이션을 패키징한다 |
| `jcmd`, `jps`, `jstat` | 실행 중인 JVM을 진단하고 통계를 본다 |

같은 목록에는 `jarsigner`, `jconsole`, `jdb`, `jfr`, `jmap`, `jstack`, `jwebserver` 등도 있다. 각 명령의 옵션 표 전체는 명세 페이지에 있다.

[핵심 도구 안내](https://dev.java/learn/jvm/core-tools/)의 학습 순서는 `javac`, `javap`, `javadoc`, `java`, JShell, `jar`, `jlink`, `jmod`, `jdeps`, `jdeprscan`이다.

## JShell

[JShell 소개](https://docs.oracle.com/en/java/javase/27/jshell/introduction-jshell.html)는 JShell을 Java를 배우고 코드를 프로토타이핑하는 대화형 도구로 설명한다. JDK 9에서 들어왔고, 입력한 선언·문장·식을 바로 평가해 결과를 보여 주는 REPL이다. 명령줄에서 실행한다.

보통의 개발은 전체 프로그램을 쓰고, 컴파일하고, 실행하고, 고치는 반복이다. JShell은 문장 하나, 메서드 변형, 낯선 API를 세션 안에서 시험하게 한다. 문서는 JShell이 IDE를 대체하지 않는다고 적는다. 시험한 코드를 편집기나 IDE로 옮긴다.

JDK 9 이상이 설치되어 있어야 한다. `bin`이 경로에 없으면 그 디렉터리에서 시작한다.

```text
% jshell
|  Welcome to JShell -- Version 17.0.1
|  For an introduction type: /help intro

jshell>
```

출력의 버전은 소개 문서 예제에 적힌 값이다. 튜토리얼을 따라갈 때는 `jshell -v`로 verbose 모드를 켜라고 한다. 끝낼 때는 `/exit`를 입력한다.

[jshell 명령 명세](https://docs.oracle.com/en/java/javase/27/docs/specs/man/jshell.html)는 입력 조각을 snippet이라고 부른다. 문장, 변수, 메서드, 클래스, import, 식을 받는다. 시작 스크립트로 `DEFAULT`, `JAVASE`, `PRINTING`, `TOOLING`을 줄 수 있다. `DEFAULT`는 흔히 쓰는 import, `JAVASE`는 모든 Java SE 패키지 import, `PRINTING`은 `print` 계열 메서드, `TOOLING`은 jshell 안에서 JDK 도구를 부르는 메서드를 준비한다. 클래스패스는 `--class-path`로 주고, 미리보기 기능은 `--enable-preview`로 켠다. 세션의 snippet은 파일로 저장해 나중에 다시 읽을 수 있다.

[JShell 학습 페이지](https://dev.java/learn/first-steps/first-java-code/jshell-tool/)도 언어를 배우고, 새 기능과 API를 살펴보고, 코드를 프로토타이핑하는 용도로 설명한다.

## javac로 컴파일

[`javac` 명세](https://docs.oracle.com/en/java/javase/27/docs/specs/man/javac.html)는 소스의 클래스·인터페이스 정의를 바이트코드 `.class`로 만든다고 한다. 애너테이션 처리도 할 수 있다. `JDK_JAVAC_OPTIONS`는 JDK 9부터 명령줄 앞에 붙는 옵션이다. 파일이 적으면 이름을 나열하고, 많으면 `@filename`으로 목록 파일을 준다. 소스 이름은 `.java`, 클래스 파일은 `.class`이고, 루트 이름이 클래스와 같아야 한다.

```bash
javac MyClass.java
```

학습용으로 미리보기 기능을 쓰려면 해당 릴리스의 `--enable-preview`와 `--release` 또는 `--source`를 명세에서 확인한다. 옵션 표 전체는 옮기지 않았다.

## java로 실행

[`java` 명세](https://docs.oracle.com/en/java/javase/27/docs/specs/man/java.html)는 런타임을 시작하고, 지정한 클래스를 읽고, 그 클래스의 `main`을 호출한다고 한다. 기본 `main`은 `public static`이고 반환이 없으며 `String` 배열을 받는다. Windows의 `javaw`는 콘솔 창 없이 실행하고, 실패하면 대화 상자로 오류를 보여 준다.

실행 형태는 다음과 같다.

- 클래스: `java mainclass args`
- JAR: `java -jar jarfile`. 매니페스트의 `Main-Class`가 시작 클래스다. `-jar`를 쓰면 그 JAR이 사용자 클래스의 출처가 되고 다른 클래스패스는 무시된다.
- 모듈: `java -m module` 또는 `java --module module/mainclass`
- 소스 파일: `java source-file`. 첫 번째 비옵션 항목이 `.java` 파일이면 소스 파일 모드다.

소스 파일 모드에서는 메모리에서 컴파일한 뒤 파일의 첫 최상위 클래스를 실행한다. `--source N`을 주면 그 버전의 공개 API만 쓸 수 있다. 컴파일에 쓰이는 옵션은 `--class-path`, `--module-path`, `--add-modules`, `--enable-preview` 등이다. `-processor` 같은 추가 컴파일러 옵션은 넘기지 않는다. 애너테이션 처리는 꺼진다. 오류가 있으면 표준 오류에 메시지를 내고 0이 아닌 코드로 끝난다.

JDK 11의 단일 파일 실행과 JDK 22의 여러 파일 실행은 [03-install-and-run.md](03-install-and-run.md)에 있다.

## jar

[`jar` 명세](https://docs.oracle.com/en/java/javase/27/docs/specs/man/jar.html)는 클래스와 리소스를 하나의 아카이브로 묶고, 개별 항목을 꺼내거나 되돌리는 도구로 설명한다. 실행 가능한 애플리케이션 JAR은 매니페스트에 `Main-Class`를 두고 `java -jar`로 시작한다. 자세한 연산 글자와 옵션은 명세 페이지에 있다.

## Javadoc

[Javadoc 가이드](https://docs.oracle.com/en/java/javase/27/javadoc/javadoc-tool.html)는 Javadoc이 소스와 클래스 파일을 읽어 doclet이라는 교체 가능한 뒷단이 분석하게 한다고 한다. 소스에 문서 주석이 있어야 하고, doclet을 지정하지 않으면 Standard Doclet이 HTML을 만든다. 다른 doclet은 맞춤법 보고처럼 다른 출력을 만들 수 있고, 그때는 이 가이드의 설명이 그대로 맞지 않을 수 있다.

Standard Doclet은 코드 조각, 검색, 요약 페이지를 지원한다. 검색은 JavaScript를 쓰며, 끄면 A-Z 색인으로 같은 정보를 볼 수 있다. JDK 27 릴리스 노트는 `javadoc`이 `doc-files`의 하위 디렉터리를 기본으로 복사한다고 적는다. 이전 기본으로 되돌리려면 `-excludedocfilessubdir`에 `*`를 줄 수 있다고 한다.

문서 주석의 형식은 [문서 주석 명세](https://docs.oracle.com/en/java/javase/27/docs/specs/javadoc/doc-comment-spec.html)에 있다. 태그 전체는 그 명세를 연다.

## jpackage

[패키징 개요](https://docs.oracle.com/en/java/javase/27/jpackage/packaging-overview.html)는 `jpackage`가 모듈형·비모듈형 애플리케이션의 설치 패키지를 만든다고 한다. 입력은 이미 빌드한 애플리케이션이고, 런타임은 `jlink`로 만든다. 아이콘, 설치 위치, JVM 옵션, 파일 연결, 메뉴, 여러 실행기, macOS 서명을 옵션으로 줄 수 있다.

패키지는 대상 플랫폼에서 만들어야 한다. 플랫폼마다, 형식이 여러 개면 형식마다 도구를 실행한다.

| 플랫폼 | 형식 | 추가로 필요한 것 |
| --- | --- | --- |
| Linux | `deb`, `rpm` | Red Hat은 `rpm-build`, Ubuntu는 `fakeroot` |
| macOS | `pkg`, `dmg` 안의 `app` | 서명이나 아이콘을 쓰면 Xcode 명령줄 도구 |
| Windows | `exe`, `msi` | WiX 3.0 이상 |

먼저 JAR 또는 모듈, 이름·버전·라이선스 같은 메타데이터, 설치·실행 옵션을 준비한다. 설치 패키지 전에 `--type app-image`로 애플리케이션 이미지만 만들어 시험할 수 있다. 옵션 표는 [`jpackage` 명령 명세](https://docs.oracle.com/en/java/javase/27/docs/specs/man/jpackage.html)에 있다.
