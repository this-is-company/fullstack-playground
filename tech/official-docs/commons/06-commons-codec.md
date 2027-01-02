# Commons Codec

확인일: 2027-01-02

공식 출처:

- https://commons.apache.org/proper/commons-codec/
- https://commons.apache.org/proper/commons-codec/apidocs/index.html
- https://commons.apache.org/proper/commons-codec/apidocs/org/apache/commons/codec/package-summary.html
- https://commons.apache.org/proper/commons-codec/apidocs/org/apache/commons/codec/binary/Base64.html
- https://commons.apache.org/proper/commons-codec/apidocs/org/apache/commons/codec/language/Soundex.html
- https://commons.apache.org/proper/commons-codec/dependency-info.html

## 무엇을 위한 라이브러리인가

[Commons Codec](https://commons.apache.org/proper/commons-codec/)은 Base64, Hex, 음성학적 인코딩, URL처럼 흔히 쓰는 인코더와 디코더를 제공한다. Codec은 Base64 구현이 프로젝트마다 갈라져 있던 일을 한곳으로 모으려는 시도에서 시작했다고 홈이 설명한다. 추상 프레임워크도 있지만, 중심은 흔한 인코딩을 다루는 동작하는 유틸리티다.

확인 시점 릴리스는 1.23.0이고, 최신 릴리스는 Java 8 이상이 필요하다. 홈은 사용자 가이드로 `userguide.html`을 가리키지만, 확인일에는 그 주소가 404였다. 기능 개요는 Javadoc Overview에 있다. 별도 사용자 가이드 본문은 열리지 않으므로, 아래 사용법은 클래스 Javadoc의 공식 설명을 따른다.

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

## Base64 사용

`Base64`는 RFC 2045의 Base64 Content-Transfer-Encoding을 구현하고, RFC 4648의 일부도 따른다. 이 클래스는 스레드에 안전하다. 바이트 스트림을 다루며, 하위 127 ASCII와 호환되는 문자 인코딩만 다룬다고 Javadoc이 적는다.

새 인스턴스는 `Base64.Builder`로 설정한다. Javadoc의 설정 예:

```java
Base64 base64 = Base64.builder()
  .setDecodingPolicy(CodecPolicy.LENIENT)
  .setEncodeTable(customEncodeTable)
  .setLineLength(0)
  .setLineSeparator('\r', '\n')
  .setPadding('=')
  .setUrlSafe(false)
  .get();
```

기본값은 URL-safe 꺼짐, 줄 길이 76, 줄 구분 CRLF, 패딩 `'='`, 디코딩 정책 `CodecPolicy.LENIENT`다. 정적 디코딩 편의 메서드는 lenient라서, 정규형이 아닌 입력도 받아들이고 서로 다른 인코딩 문자열이 같은 바이트로 디코딩될 수 있다. 정규 입력만 받으려면 strict 인스턴스를 만든다.

```java
Base64 standard = Base64.builder().setDecodingPolicy(CodecPolicy.STRICT).get();
Base64 urlSafe = Base64.builder().setUrlSafe(true).setDecodingPolicy(CodecPolicy.STRICT).get();
```

표준 인스턴스는 부분 블록에 패딩을 요구하고, URL-safe 인스턴스는 패딩 없는 입력을 요구한다고 Javadoc이 적는다. 문자열과 바이트를 오갈 때는 `encodeBase64String`과 `decodeBase64`를 쓴다. 줄바꿈 없는 출력이 필요하면 빌더에서 줄 길이를 0으로 둔다.

## Soundex 사용

`Soundex`는 문자열을 Soundex 값으로 인코딩한다. 비슷한 이름을 묶는 데 쓰이며, 비슷한 음소를 찾는 일반 용도로도 쓸 수 있다고 Javadoc이 설명한다. 이 클래스도 스레드에 안전하다.

기본 생성자는 미국 영어 매핑을 쓴다. `US_ENGLISH`는 H와 W를 묵음으로 다룬다. 첫 글자가 아니면 무시하고, 같은 코드의 자음 사이 구분자로도 쓰지 않는다.

```java
String code = new Soundex().soundex("Williams");
int same = Soundex.US_ENGLISH.difference("Smith", "Smythe");
```

`difference`는 두 문자열을 인코딩한 뒤 앞에서부터 같은 문자 수를 돌려준다. 값은 0부터 4까지이며, 0은 유사성이 거의 없고 4는 같거나 매우 비슷하다는 뜻이다.

Digest 패키지를 비밀번호나 보안 용도로 쓸 때는 Javadoc의 경고를 먼저 읽는다. 메서드별 오버로드는 각 클래스 Javadoc을 본다.
