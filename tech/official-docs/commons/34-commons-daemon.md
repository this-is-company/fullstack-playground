# Commons Daemon

확인일: 2027-01-02

공식 출처:

- https://commons.apache.org/proper/commons-daemon/
- https://commons.apache.org/proper/commons-daemon/jsvc.html
- https://commons.apache.org/proper/commons-daemon/procrun.html
- https://commons.apache.org/proper/commons-daemon/apidocs/org/apache/commons/daemon/Daemon.html
- https://commons.apache.org/proper/commons-daemon/dependency-info.html

## 무엇을 위한 라이브러리인가

[Commons Daemon](https://commons.apache.org/proper/commons-daemon/)은 Unix 데몬처럼 Java 코드를 호출하는 다른 방식이다. Java 애플리케이션을 이식성 있게 시작하는 공식 진입점은 여전히 `public static void main(String[])` 하나다. 대화형 클라이언트는 사용자가 종료를 명령할 수 있지만, 서버 애플리케이션은 곧 종료된다는 사실을 가상 머신에 알리는 이식성 있는 방법이 없다.

서버는 종료 전에 세션을 디스크에 쓰거나 웹 애플리케이션을 파괴해야 할 수 있다. `ServerSocket`으로 종료 메시지를 기다리는 방법은 운영체제가 프로세스에 알리지 않고 끝낼 수 있고, 종료 메시지를 아는 공격자가 서비스를 끊을 수 있다. Unix의 데몬은 신호로, Windows의 서비스는 정해진 호출로 운영체제가 종료를 알린다.

확인 시점 릴리스는 1.6.1이다. 원래 Java 클래스는 Jakarta Tomcat 4.0에서 왔고, 패키지 이름은 `org.apache.commons.daemon`이다.

## 구성

Daemon은 두 부분이다. 운영체제와 맞닿는 부분은 C로 쓰였고, Daemon API는 Java로 쓰였다. Win32에서는 procrun을, UNIX 계열에서는 jsvc를 쓴다.

## Maven

```xml
<dependency>
  <groupId>commons-daemon</groupId>
  <artifactId>commons-daemon</artifactId>
  <version>1.6.1</version>
</dependency>
```

라이브러리 jar만으로는 운영체제 서비스 등록이 끝나지 않는다.

## Daemon 인터페이스

`Daemon` Javadoc은 플랫폼별 도우미 프로그램이 `Daemon`을 구현한 클래스를 초기화, 시작, 정지하게 한다고 한다. 구현 클래스는 인자 없는 public 생성자가 있어야 한다.

- `init(DaemonContext)`: JVM이 뜬 뒤 한 번 호출된다. Unix에서는 슈퍼유저 권한으로 호출될 수 있다. `ServerSocket` 생성처럼 권한이 필요한 설정은 여기서 하고, `accept` 스레드 시작은 `start()`로 미룬다.
- `start()`: `init`이 성공하고 보안 수준이 낮아진 뒤 호출된다. 스레드를 시작한 뒤 제어를 돌려줘야 `stop()`이 호출될 수 있다.
- `stop()`: 동작을 멈춘다. 소켓과 파일 서술자는 `destroy()`에서 푼다. 컨테이너가 `stop()` 뒤에 `start()`를 다시 호출할 수 있다.
- `destroy()`: `stop()` 뒤 JVM이 끝나기 전에 호출된다. 다시 시작하려면 `init()`부터 다시 한다.

## jsvc

[jsvc](https://commons.apache.org/proper/commons-daemon/jsvc.html)는 Unix에서 Java 애플리케이션을 쉽게 데몬으로 돌리게 한다. root로 낮은 포트에 바인드한 뒤 권한을 낮출 수 있다. Win32에서는 Cygwin으로도 돌릴 수 있지만, Windows 서비스는 procrun을 권한다.

jsvc를 쓰는 방법은 두 가지다.

1. `Daemon` 인터페이스를 구현한 클래스를 만든다.
2. `init(String[] arguments)`, `start()`, `stop()`, `destroy()` 메서드를 가진 클래스를 만든다. `Daemon` 인터페이스와 달리 `init`은 문자열 배열을 받는다.

```text
./jsvc -cp commons-daemon.jar:my.jar MyClass
```

직접 메서드 호출 방식은 `commons-daemon.jar` 없이 다음처럼 적을 수도 있다고 jsvc 문서가 보여 준다.

```text
./jsvc -cp my.jar MyClass
```

jsvc는 launcher, controller, controlled 프로세스 세 개로 동작한다. controlled 프로세스가 JVM 메인 스레드이며, JVM이 죽으면 controller가 다시 띄운다. `-user`로 권한을 낮출 수 있다. 옵션 목록은 `./jsvc -help`를 본다.

## procrun

[procrun](https://commons.apache.org/proper/commons-daemon/procrun.html)은 Windows에서 Java 애플리케이션을 서비스로 감싼다. 설치 예:

```text
prunsrv //IS//TestService --DisplayName="Test Service" \
        --Install=prunsrv.exe --Jvm=auto --StartMode=jvm --StopMode=jvm \
        --StartClass=org.apache.SomeStartClass --StartParams=arg1;arg2;arg3 \
        --StopClass=org.apache.SomeStopClass --StopParams=arg1#arg2
```

jvm 모드에서는 시작 메서드가 정지 메서드가 호출될 때까지 반환하면 안 된다고 문서가 적는다. 시작과 정지는 서로 다른 스레드에서 호출된다.

```java
class MyClass {
    static void start(String[] args) {
        // 서비스 시작
    }
    static void stop(String[] args) {
        // 서비스 정지
    }
}
```

```text
--Classpath MyClass.jar
--StartMode jvm --StartClass MyClass --StartMethod start
--StopMode  jvm --StopClass  MyClass --StopMethod  stop
```

Java 모드와 exe 모드는 대상 애플리케이션을 별도 프로세스로 띄운다. 정지 쪽이 시작 쪽에 중지를 알려야 한다.
