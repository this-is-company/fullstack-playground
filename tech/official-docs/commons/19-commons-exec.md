# Commons Exec

확인일: 2027-01-02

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

튜토리얼은 한 문자열을 따옴표 기준으로 나누는 일이 오류가 나기 쉽다고 하고, 명령줄을 인자 단위로 쌓으라고 권한다.

```java
Map map = new HashMap();
map.put("file", new File("invoice.pdf"));
CommandLine cmdLine = new CommandLine("AcroRd32.exe");
cmdLine.addArgument("/p");
cmdLine.addArgument("/h");
cmdLine.addArgument("${file}");
cmdLine.setSubstitutionMap(map);
DefaultExecutor executor = DefaultExecutor.builder().get();
executor.setExitValue(1);
ExecuteWatchdog watchdog = ExecuteWatchdog.builder().setTimeout(Duration.ofSeconds(60)).get();
executor.setWatchdog(watchdog);
int exitValue = executor.execute(cmdLine);
```

`${file}`에 `java.io.File`을 넘기면 운영체제에 맞는 파일 이름으로 바뀐다.

동기 실행은 인쇄가 끝나거나 watchdog이 프로세스를 죽일 때까지 작업 스레드를 막는다. 비동기 실행은 `ExecuteResultHandler`를 `execute`에 넘긴다.

```java
DefaultExecuteResultHandler resultHandler = new DefaultExecuteResultHandler();
Executor executor = DefaultExecutor.builder().get();
executor.setExitValue(1);
executor.setWatchdog(watchdog);
executor.execute(cmdLine, resultHandler);
resultHandler.waitFor();
int exitValue = resultHandler.getExitValue();
```

튜토리얼 페이지에는 스트림 처리와 환경 변수를 다루는 별도 절이 없다. 그 사용은 Javadoc을 본다. 실행 가능한 튜토리얼 코드는 `src/test/java/org/apache/commons/exec/TutorialTest.java`에 있다고 튜토리얼이 적는다.
