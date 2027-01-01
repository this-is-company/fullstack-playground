# Commons Codec

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-codec/
- https://commons.apache.org/proper/commons-codec/apidocs/index.html
- https://commons.apache.org/proper/commons-codec/apidocs/org/apache/commons/codec/package-summary.html
- https://commons.apache.org/proper/commons-codec/dependency-info.html

## 무엇을 위한 라이브러리인가

[Commons Codec](https://commons.apache.org/proper/commons-codec/)은 Base64, Hex, 음성학적 인코딩, URL처럼 흔히 쓰는 인코더와 디코더를 제공한다. Codec은 Base64 구현이 프로젝트마다 갈라져 있던 일을 한곳으로 모으려는 시도에서 시작했다고 홈이 설명한다. 추상 프레임워크도 있지만, 중심은 흔한 인코딩을 다루는 동작하는 유틸리티다.

확인 시점 릴리스는 1.23.0이고, 최신 릴리스는 Java 8 이상이 필요하다. 홈은 사용자 가이드로 `userguide.html`을 가리키지만, 확인일에는 그 주소가 404였다. 기능 개요는 Javadoc Overview에 있다.

## Maven

```xml
<dependency>
  <groupId>commons-codec</groupId>
  <artifactId>commons-codec</artifactId>
  <version>1.23.0</version>
</dependency>
```

## 패키지와 클래스

최상위 `org.apache.commons.codec`는 하위 패키지 구현이 쓰는 인터페이스와 클래스를 담는다. Javadoc Overview가 나누는 갈래는 다음과 같다.

### Binary

- `Base16`, `Base16InputStream`, `Base16OutputStream`: RFC 4648 Base 16
- `Base32`, `Base32InputStream`, `Base32OutputStream`: RFC 4648 Base32
- `Base64`, `Base64InputStream`, `Base64OutputStream`: RFC 2045 Base64
- `BinaryCodec`: 바이트 배열과 `"0"`/`"1"` 문자열
- `Hex`: 16진 문자열

스트림 클래스는 크기에 제한 없이 스트리밍으로 인코딩하거나 디코딩한다.

### Digest

Javadoc은 이 패키지의 일부 함수가 암호학에 적합하지 않거나, 더 이상 암호학적으로 안전하지 않을 수 있다고 경고한다.

- `DigestUtils`: `MessageDigest` 작업을 단순하게 하고, GNU libc `crypt(3)`와 호환되는 비밀번호 해시 함수를 제공한다.
- `HmacUtils`: `Mac` 작업을 단순하게 한다. 모든 JCE 구현이 모든 알고리즘을 지원하지는 않으며, 지원하지 않으면 `IllegalArgumentException`이 난다.
- `Blake3`: 임의 길이 출력을 내는 해시. 비밀번호 해시 알고리즘이 아니며, 비밀번호에는 Argon2 같은 알고리즘이 더 적절하다고 문서가 적는다.
- `Crypt`, `Md5Crypt`, `Sha2Crypt`, `UnixCrypt`: Unix crypt 계열
- `MurmurHash2`, `MurmurHash3`, `XXHash32`: 비암호 해시
- `PureJavaCrc32`, `PureJavaCrc32C`: CRC32

### Language

발음이 비슷한 문자열을 같은 값으로 모으는 인코더다. `Soundex`, `RefinedSoundex`, `Metaphone`, `DoubleMetaphone`, `Caverphone1`, `Caverphone2`, `ColognePhonetic`, `DaitchMokotoffSoundex`가 있다.

### Network

Javadoc Overview는 네트워크 인코더로 `BCodec` 등을 나열한다. URL 인코딩도 홈 설명이 예로 든다.

## 사용 방법

공식 사이트는 짧은 애플리케이션 예제 대신 Javadoc Overview와 각 클래스 Javadoc을 사용 문서로 둔다. 확인일에 별도 사용자 가이드 본문은 열리지 않았다. 사용하려면 필요한 인코더 클래스의 Javadoc을 연다. 예를 들어 Base64는 `org.apache.commons.codec.binary.Base64`, 16진은 `Hex`, 음성 비교는 `Soundex`다.

Digest 패키지를 비밀번호나 보안 용도로 쓸 때는 Javadoc의 경고를 먼저 읽는다.
