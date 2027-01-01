# Commons Daemon

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-daemon/
- https://commons.apache.org/proper/commons-daemon/jsvc.html
- https://commons.apache.org/proper/commons-daemon/procrun.html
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

라이브러리 jar만으로는 운영체제 서비스 등록이 끝나지 않는다. Unix에서는 [jsvc](https://commons.apache.org/proper/commons-daemon/jsvc.html) 문서를, Windows에서는 [procrun](https://commons.apache.org/proper/commons-daemon/procrun.html) 문서를 본다. Java 쪽에서는 `org.apache.commons.daemon`의 Daemon API를 구현해, 시작과 종료 신호를 애플리케이션 수명에 연결한다. jsvc 페이지는 네이티브 실행 파일의 설치와 옵션을 다룬다.
