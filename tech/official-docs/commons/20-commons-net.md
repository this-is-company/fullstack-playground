# Commons Net

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-net/
- https://commons.apache.org/proper/commons-net/dependency-info.html
- https://commons.apache.org/proper/commons-net/examples/ftp/FTPClientExample.java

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

## 예제

홈은 동작하는 샘플 애플리케이션이 있다고 한다. 소스는 소스 배포와 바이너리 배포에 들어 있고, 컴파일된 jar도 제공된다. 샘플을 쓰려면 예제 jar와 메인 jar를 같은 디렉터리에 둔다.

사이트에 올라 있는 예제 소스에는 다음이 있다.

- FTP: `FTPClientExample.java`, `ServerToServerFTP.java`, `TFTPExample.java`
- 메일: `IMAPMail.java`, `POP3Mail.java`, `SMTPMail.java`
- NNTP: `ArticleReader.java` 등
- NTP: `NTPClient.java`, `TimeClient.java`
- Telnet: `TelnetClientExample.java`, `WeatherTelnet.java`
- Unix 서비스: chargen, daytime, echo, finger, whois

FTP 클라이언트 예제의 공식 위치는 [FTPClientExample.java](https://commons.apache.org/proper/commons-net/examples/ftp/FTPClientExample.java)다. 각 프로토콜 클래스의 연결, 로그인, 명령 메서드는 Javadoc을 본다. 홈은 프로토콜별 짧은 사용 설명서를 따로 두지 않고, 기능 목록과 예제 소스를 안내한다.
