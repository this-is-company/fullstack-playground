# Commons Net

확인일: 2027-01-02

공식 출처:

- https://commons.apache.org/proper/commons-net/
- https://commons.apache.org/proper/commons-net/dependency-info.html
- https://commons.apache.org/proper/commons-net/examples/ftp/FTPClientExample.java
- https://commons.apache.org/proper/commons-net/examples/ntp/NTPClient.java

## 무엇을 위한 라이브러리인가

[Commons Net](https://commons.apache.org/proper/commons-net/)은 여러 기본 인터넷 프로토콜의 클라이언트 쪽을 구현한다. 목적은 기본 프로토콜에 접근하게 하는 것이다. 그래서 일부 설계는 객체 지향 원칙과 어긋난다고 홈이 밝힌다. 가능하면 TFTP 파일 보내기와 받기처럼 프로토콜의 전체 기능을 제공하고, 프로그래머가 직접 구현을 짤 수 있도록 TFTP 패킷 클래스와 송수신 메서드 같은 기본 요소도 연다.

지원 프로토콜은 FTP/FTPS, 실험적인 HTTP 위의 FTP, NNTP, SMTP(S), POP3(S), IMAP(S), Telnet, TFTP, Finger, Whois, rexec/rcmd/rlogin, Time(rdate)과 Daytime, Echo, Discard, NTP/SNTP다.

이 라이브러리는 원래 ORO, Inc.의 상용 Java 라이브러리 NetComponents였다. 1998년 1.3.8 이후 소스가 Apache Software Foundation에 기증되었다. 현재 버전 번호는 옛 번호와 이어지지 않는다.

확인 시점 릴리스는 3.13.0이다.

## Maven

```xml
<dependency>
  <groupId>commons-net</groupId>
  <artifactId>commons-net</artifactId>
  <version>3.13.0</version>
</dependency>
```

## 예제 실행

홈은 동작하는 샘플 애플리케이션이 있다고 한다. 소스는 소스 배포와 바이너리 배포에 들어 있고, 컴파일된 jar도 제공된다. 홈에 적힌 실행 예는 버전 3.8.0 jar 이름을 쓴다. 확인 시점 릴리스에 맞추려면 jar 파일의 버전을 사이트 다운로드와 맞춘다.

```text
java -jar [path/]commons-net-examples-3.8.0.jar FTPClientExample [parameters]
```

또는 예제 jar와 메인 jar를 클래스패스에 두고 클래스를 직접 호출한다.

사이트에 올라 있는 예제 소스는 FTP, 메일, NNTP, NTP, Telnet, Unix 서비스로 나뉜다. 홈은 프로토콜별 짧은 사용 설명서를 따로 두지 않는다. 아래는 사이트가 공개한 예제 소스에서 연결 순서를 옮긴 것이다.

## FTP 클라이언트

[FTPClientExample.java](https://commons.apache.org/proper/commons-net/examples/ftp/FTPClientExample.java)는 FTP 서버에 연결해 파일을 받는 예다. `-s`이면 로컬 파일을 서버에 올리고, 기본 전송은 ASCII이며 `-b`이면 바이너리다.

프로토콜을 지정하지 않으면 `FTPClient`를 만든다. `-p`가 있으면 `FTPSClient`를, HTTP 프록시가 있으면 `FTPHTTPClient`를 만든다. 연결한 뒤에는 응답 코드를 확인하라고 예제가 적는다.

```java
FTPClient ftp = new FTPClient();
ftp.connect(server);
int reply = ftp.getReplyCode();
if (!FTPReply.isPositiveCompletion(reply)) {
    ftp.disconnect();
    System.err.println("FTP server refused connection.");
    return;
}

if (!ftp.login(user, password)) {
    ftp.logout();
    return;
}

ftp.setFileType(FTP.ASCII_FILE_TYPE);
ftp.enterLocalPassiveMode();

try (OutputStream output = new FileOutputStream(local)) {
    ftp.retrieveFile(remote, output);
}

ftp.logout();
ftp.disconnect();
```

예제는 방화벽 때문에 기본을 패시브 모드로 둔다. 업로드는 `storeFile(remote, input)`이다. 목록은 `listFiles`, `listNames`, `mlistDir`, `mlistFile`을 쓴다. 서버가 ASCII를 기본으로 두지 않는 경우가 있어, 예제는 ASCII 전송에서도 `setFileType`을 호출한다.

## NTP 클라이언트

[NTPClient.java](https://commons.apache.org/proper/commons-net/examples/ntp/NTPClient.java)는 `NTPUDPClient`로 NTP 서버에 데이터그램을 보내고 시각을 받는 예다.

```java
try (NTPUDPClient client = new NTPUDPClient()) {
    client.setDefaultTimeout(Duration.ofSeconds(10));
    client.open();
    InetAddress hostAddr = InetAddress.getByName(host);
    TimeInfo info = client.getTime(hostAddr);
    info.computeDetails();
    Long offsetMillis = info.getOffset();
    Long delayMillis = info.getDelay();
}
```

예제는 응답이 10초를 넘으면 타임아웃한다. `TimeInfo`에서 왕복 지연과 시계 오프셋을 계산해 출력한다. stratum, 참조 식별자, 네 시각 필드를 읽는 코드는 같은 예제 소스에 있다.

다른 프로토콜의 연결, 로그인, 명령은 해당 예제 소스와 Javadoc을 본다.
