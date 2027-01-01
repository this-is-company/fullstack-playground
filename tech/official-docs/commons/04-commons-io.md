# Commons IO

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-io/
- https://commons.apache.org/proper/commons-io/description.html
- https://commons.apache.org/proper/commons-io/bestpractices.html
- https://commons.apache.org/proper/commons-io/dependency-info.html
- https://commons.apache.org/proper/commons-io/apidocs/org/apache/commons/io/package-summary.html

## 무엇을 위한 라이브러리인가

[Commons IO](https://commons.apache.org/proper/commons-io/)는 IO 기능을 개발할 때 쓰는 유틸리티 라이브러리다. 스트림, 리더, 라이터, 파일을 다루는 클래스와, `java.nio.file` 확장, 파일 필터, 입출력 구현, 파일 시스템 감시, 역직렬화 제어를 제공한다.

확인 시점 릴리스는 2.22.0이며, 현재 릴리스는 Java 8 이상이 필요하다. 2.7 이상도 Java 8, 2.6은 Java 7, 2.3부터 2.5는 Java 6, 2.2는 Java 5다.

## Maven

```xml
<dependency>
  <groupId>commons-io</groupId>
  <artifactId>commons-io</artifactId>
  <version>2.22.0</version>
</dependency>
```

## 패키지

홈이 소개하는 패키지는 다음과 같다.

| 패키지 | 설명 |
| --- | --- |
| `org.apache.commons.io` | 스트림, 리더, 라이터, 파일 유틸리티 |
| `org.apache.commons.io.build` | IO 빌더 |
| `org.apache.commons.io.charset` | `java.nio.charset` |
| `org.apache.commons.io.comparator` | File과 Path용 Comparator |
| `org.apache.commons.io.file` | `java.nio.file` 확장 |
| `org.apache.commons.io.file.attribute` | `java.nio.file.attribute` |
| `org.apache.commons.io.file.spi` | `java.nio.file.spi` 확장 |
| `org.apache.commons.io.filefilter` | `FileFilter`와 `FilenameFilter`를 합친 `IOFileFilter` |
| `org.apache.commons.io.function` | IO 전용 함수형 인터페이스 |
| `org.apache.commons.io.input` | `InputStream`, `Reader` 구현 |
| `org.apache.commons.io.input.buffer` | `CircularBufferInputStream`, `PeekableInputStream` 같은 버퍼 입력 |
| `org.apache.commons.io.monitor` | 디렉터리와 파일의 생성·수정·삭제 감시 |
| `org.apache.commons.io.output` | `OutputStream`, `Writer` 구현 |
| `org.apache.commons.io.serialization` | 클래스 역직렬화를 제어하는 프레임워크 |

## 사용자 가이드의 사용법

사용자 가이드는 유틸리티 클래스, 엔디안 클래스, 줄 반복자, 파일 필터, 파일 비교자, 스트림 구현을 소개한다.

### IOUtils

`IOUtils`는 `InputStream`, `OutputStream`, `Reader`, `Writer`의 읽기, 쓰기, 복사를 다룬다. URL에서 바이트를 읽어 출력하는 일을 보통은 `BufferedReader`로 한 줄씩 읽지만, 가이드는 다음처럼 줄일 수 있다고 한다.

```java
InputStream in = new URL("https://commons.apache.org").openStream();
try {
    System.out.println(IOUtils.toString(in));
} finally {
    IOUtils.closeQuietly(in);
}
```

가이드는 이 방법이 1GB 파일을 읽으면 1GB짜리 String을 만들려고 한다고 한계를 밝힌다. 큰 입력은 한 번에 문자열로 모으지 않는다.

### FileUtils

`FileUtils`는 File 객체의 읽기, 쓰기, 복사, 비교를 다룬다. 파일 전체를 줄 단위로 읽는 예:

```java
File file = new File("/commons/io/project.properties");
List lines = FileUtils.readLines(file, "UTF-8");
```

### FilenameUtils

`FilenameUtils`는 File 객체 없이 파일 이름을 다루며, Unix와 Windows에서 같게 동작하도록 맞춰져 있다.

```java
String filename = "C:/commons/io/../lang/project.xml";
String normalized = FilenameUtils.normalize(filename);
// 결과는 "C:/commons/lang/project.xml"
```

### FileSystemUtils

가이드는 `FileSystemUtils`가 JDK가 주지 않는 파일 시스템 기능을 다루고, 당시 설명에서는 드라이브의 남은 공간을 구하는 메서드만 있다고 한다. 이 기능은 명령줄을 사용하며, 네이티브 코드는 쓰지 않는다.

```java
long freeSpace = FileSystemUtils.freeSpace("C:/");
```

### 엔디안

`EndianUtils`는 엔디안을 바꾸는 static 메서드를 담는다. Little Endian은 Intel처럼 낮은 자리 바이트가 낮은 주소에 있고, Big Endian은 Motorola처럼 반대다.

더 자세한 클래스 설명은 Javadoc에 있고, 모범 사례는 [bestpractices.html](https://commons.apache.org/proper/commons-io/bestpractices.html)에 있다.
