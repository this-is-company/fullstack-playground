# Commons Exec

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-exec/
- https://commons.apache.org/proper/commons-exec/tutorial.html
- https://commons.apache.org/proper/commons-exec/dependency-info.html

## 무엇을 위한 라이브러리인가

[Commons Exec](https://commons.apache.org/proper/commons-exec/)는 Java에서 외부 프로세스를 실행하고 환경을 다루는 API다. 외부 프로세스 실행은 플랫폼에 따라 달라지고, Windows에서는 `cmd.exe`를 써야 하거나 버퍼가 작아 교착이 나는 동작을 알고 시험해야 한다. JRE 지원은 제한적이며, Java SE 1.5의 `ProcessBuilder`에서 나아졌다. 환경 변수도 실행 전후에 알아야 할 수 있다.

이 컴포넌트의 범위는 넓은 운영체제를 지원하면서도 플랫폼마다 API가 같은 프로세스 실행 패키지를 만들고 유지하는 것이다. 일부 운영체제에서는 Java 코드에 스크립트가 더해질 수 있다.

확인 시점 릴리스는 1.6.0이다.

## Maven

```xml
<dependency>
  <groupId>org.apache.commons</groupId>
  <artifactId>commons-exec</artifactId>
  <version>1.6.0</version>
</dependency>
```

## 튜토리얼

튜토리얼은 `Runtime.exec()`만으로 충분해 보일 수 있지만, 실제로는 여러 번 겪은 문제를 다룬다고 시작한다.

Windows에서 Acrobat Reader로 PDF를 인쇄하는 명령은 `AcroRd32.exe /p /h file`이다.

```java
String line = "AcroRd32.exe /p /h " + file.getAbsolutePath();
CommandLine cmdLine = CommandLine.parse(line);
DefaultExecutor executor = DefaultExecutor.builder().get();
int exitValue = executor.execute(cmdLine);
```

Acrobat Reader는 성공해도 종료 값 1을 돌려줄 수 있다. 보통 1은 실패로 본다. 성공으로 볼 종료 값을 지정한다.

```java
executor.setExitValue(1);
```

프로세스가 멈추면 watchdog으로 제한 시간 뒤에 종료할 수 있다.

```java
ExecuteWatchdog watchdog = ExecuteWatchdog.builder()
    .setTimeout(Duration.ofSeconds(60))
    .get();
executor.setWatchdog(watchdog);
```

경로에 공백이 있으면 명령줄이 여러 인자로 갈라진다. 큰따옴표로 감싸 하나의 인자로 다룬다.

```java
String line = "AcroRd32.exe /p /h \"" + file.getAbsolutePath() + "\"";
```

스트림 처리, 비동기 실행, 환경 변수는 [tutorial.html](https://commons.apache.org/proper/commons-exec/tutorial.html)의 나머지 절을 본다.
