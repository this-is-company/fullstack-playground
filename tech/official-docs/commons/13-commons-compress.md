# Commons Compress

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-compress/
- https://commons.apache.org/proper/commons-compress/examples.html
- https://commons.apache.org/proper/commons-compress/dependency-info.html

## 무엇을 위한 라이브러리인가

[Commons Compress](https://commons.apache.org/proper/commons-compress/)는 ar, cpio, Unix dump, tar, zip, gzip, XZ, Pack200, bzip2, 7z, arj, LZMA, snappy, DEFLATE, lz4, Brotli, Zstandard, DEFLATE64, Z 파일을 다루는 API를 정의한다. 현재 릴리스는 Java 8 이상이 필요하다. 확인 시점 릴리스는 1.28.0이다.

라이브러리는 compressor와 archiver로 나뉜다. compressor는 보통 항목 하나를 담는 스트림을 압축하거나 푼다. archiver는 여러 항목이 들어 있는 아카이브를 다루고, 항목은 `ArchiveEntry`로 표현되며 보통 파일이나 디렉터리 하나에 대응한다.

코드의 출처는 여럿이다. bzip2, tar, zip은 Avalon Excalibur를 거쳐 왔고, 그 이전은 Ant다. tar는 Tim Endres의 퍼블릭 도메인 패키지이고, bzip2는 Keiron Liddle과 Julian Seward의 libbzip2 작업에 바탕을 둔다. cpio는 Michael Kuss와 jRPM이 기여했고, pack200은 Apache Harmony에서 왔다.

## Maven

```xml
<dependency>
  <groupId>org.apache.commons</groupId>
  <artifactId>commons-compress</artifactId>
  <version>1.28.0</version>
</dependency>
```

XZ와 LZMA는 XZ for Java, Brotli는 Google Brotli 라이브러리가 맡는다고 홈이 적는다. gzip 지원의 상당 부분은 `java.util.zip`이 제공한다.

## 예제 문서의 사용법

예제 문서는 compressor 형식으로 gzip, bzip2, XZ, LZMA, Pack200, DEFLATE, Brotli, DEFLATE64, Zstandard, Z를, archiver 형식으로 7z, ar, arj, cpio, dump, tar, zip을 든다. Pack200은 JAR만 압축할 수 있는 특수 경우다. arj, dump, Brotli, DEFLATE64, Z는 읽기만 지원한다. arj는 압축되지 않은 아카이브만 읽고, 7z는 여러 압축과 암호화 알고리즘으로 읽을 수 있지만 쓸 때는 암호화를 지원하지 않는다.

스트림 클래스는 호출자가 준 스트림을 추가 버퍼 없이 직접 감싼다. 대부분 버퍼링의 이득이 있으므로 `BufferedInputStream`이나 `BufferedOutputStream`으로 감싸라고 권한다.

형식 이름으로 출력 스트림을 만드는 예:

```java
CompressorOutputStream gzippedOut = new CompressorStreamFactory()
    .createCompressorOutputStream(CompressorStreamFactory.GZIP, myOutputStream);
```

입력 형식을 추측하는 예:

```java
ArchiveInputStream input = new ArchiveStreamFactory()
    .createArchiveInputStream(originalInput);

CompressorInputStream input = new CompressorStreamFactory()
    .createCompressorInputStream(originalInput);
```

LZMA와 Brotli는 형식을 탐지할 방법이 없어 `createCompressorInputStream`의 두 인자 버전을 써야 한다. Compress 1.9 이전에는 `.Z`도 자동 탐지되지 않았다.

1.14부터 `CompressorStreamFactory`는 압축하거나 풀 때 쓸 메모리 상한을 선택 생성자 인자로 받을 수 있다. 1.14 시점에는 이 설정이 Z 등의 압축 해제에만 영향을 준다고 예제 문서가 적는다.

tar나 zip의 항목을 하나씩 읽고 쓰는 더 긴 예는 [examples.html](https://commons.apache.org/proper/commons-compress/examples.html)에 이어진다.
