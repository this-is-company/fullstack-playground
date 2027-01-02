# Commons Crypto

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-crypto/
- https://commons.apache.org/proper/commons-crypto/userguide.html
- https://commons.apache.org/proper/commons-crypto/dependency-info.html

## 무엇을 위한 라이브러리인가

[Commons Crypto](https://commons.apache.org/proper/commons-crypto/)는 AES-NI로 최적화한 암호 라이브러리다. OpenSSL 또는 JCE의 알고리즘 구현을 감싼다. AES 같은 암호 알고리즘을 직접 구현하지 않는다. 암호 수준과 Java 스트림 수준의 API를 제공해, 적은 코드로 성능이 높은 AES 암호화와 복호화를 하게 한다.

홈이 드는 기능은 다음과 같다.

- 낮은 수준의 암호 연산을 위한 Cipher API
- 안전한 난수 생성기
- 스트림 암호화와 복호화를 위한 Java 스트림 API
- Intel AES-NI로 최적화한 AES
- Linux, Mac OS, Windows에서의 이식성. 시스템 속성, `os.name`, `os.arch`에 따라 라이브러리를 로드한다

확인 시점 릴리스는 1.2.0이다. 사용자 가이드의 Maven 예는 아직 1.1.0을 적고, OpenSSL 1.1.1이 빌드와 실행에 필요하다고 한다.

## Maven

홈 표 릴리스 기준:

```xml
<dependency>
  <groupId>org.apache.commons</groupId>
  <artifactId>commons-crypto</artifactId>
  <version>1.2.0</version>
</dependency>
```

운영 배포는 JDK 1.8 이상과 OpenSSL 1.1.1을 전제로 한다고 사용자 가이드가 적는다. OpenSSL 버전은 `openssl version`으로 확인한다.

## 인터페이스

사용자 가이드가 나누는 갈래는 다음과 같다.

- random: `CryptoRandom` 인터페이스
- cipher: 암호화와 복호화 인터페이스
- stream: 쓸 때 암호화하고 읽을 때 복호화하는 스트림 래퍼

`CryptoRandom`은 암호학적으로 강한 난수를 제공한다. 기본 구현은 Intel DRNG로 생성을 가속한다고 한다.

Cipher는 JCE Cipher와 OpenSSL Cipher 두 구현이 있다. JCE 구현은 JCE 제공자를, OpenSSL 구현은 Intel AES-NI를 쓴다. 바이트 배열과 `ByteBuffer` 예제는 각각 `CipherByteArrayExample.java`, `CipherByteBufferExample.java`로 안내된다.

스트림에는 입력용 `CryptoInputStream`, `CTRCryptoInputStream`, `PositionedCryptoInputStream`과 출력용 `CryptoOutputStream`, `CTRCryptoOutputStream`이 있다. 스트림 예제는 `StreamExample.java`다.

가이드는 알고리즘 절차를 본문에 길게 풀지 않고, 저장소의 예제 소스 위치를 가리킨다. 호출 순서는 그 예제와 Javadoc을 본다.
