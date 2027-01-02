# Commons Imaging

확인일: 2027-01-02

공식 출처:

- https://commons.apache.org/proper/commons-imaging/
- https://commons.apache.org/proper/commons-imaging/gettingstarted.html
- https://commons.apache.org/proper/commons-imaging/sampleusage.html
- https://commons.apache.org/proper/commons-imaging/dependency-info.html
- https://javadoc.io/doc/org.apache.commons/commons-imaging/1.0.0-alpha6/org/apache/commons/imaging/Imaging.html
- https://github.com/apache/commons-imaging/blob/master/src/test/java/org/apache/commons/imaging/examples/SampleUsage.java

## 무엇을 위한 라이브러리인가

[Commons Imaging](https://commons.apache.org/proper/commons-imaging/)은 예전에 Sanselan이라고 불린 순수 Java 이미지 라이브러리다. 여러 이미지 형식을 읽고 쓰며, 크기, 색 공간, ICC 프로파일 같은 이미지 정보와 메타데이터를 빠르게 파싱한다.

네이티브 이미지 I/O 라이브러리보다 이식성이 있고, 손상되거나 악의적인 이미지에 대해 더 안정적이고 안전해야 하며, 성능도 쓸 만하다고 홈이 설명한다. ImageIO, JAI, `java.awt.Toolkit`보다 쓰기 쉽고, 더 많은 형식을 더 정확하게 지원하며, 메타데이터에 쉽게 접근한다. 첫 Apache Commons 릴리스 전에도 여러 프로젝트가 운영에 썼다고 한다.

확인 시점 릴리스는 1.0.0-alpha6이다. 알파 릴리스다.

## Maven

```xml
<dependency>
  <groupId>org.apache.commons</groupId>
  <artifactId>commons-imaging</artifactId>
  <version>1.0.0-alpha6</version>
</dependency>
```

## 시작하기

시작 문서는 Java 1.7 이상이 필요하고, 의존성이 없다고 한다. AWT는 필요하고, ImageIO는 컴파일에만 필요하며 JPEG 썸네일을 읽을 때 선택적 대비책으로 쓴다. J2ME와 Android 이식은 논의되었지만 아직 진행하지 않았다고 적혀 있다.

시작 순서:

1. 다운로드 페이지에서 최신 릴리스를 받는다.
2. jar를 클래스패스에 넣는다.
3. 샘플 코드를 본다.
4. Javadoc을 본다.

Imaging은 JDK `java.util.logging`을 쓴다. 더 자세한 출력은 FINE, 디버그 정보는 FINEST, 다시 던지지 않는 일부 예외는 SEVERE로 남긴다. 로거는 클래스 이름으로 만들어지므로 클래스나 패키지 이름으로 걸러 볼 수 있다.

컴포넌트 사이트의 “latest API docs” 주소 `apidocs/index.html`은 확인일에 404였다. 같은 사이트가 이전 릴리스 Javadoc으로 javadoc.io를 가리키고, 1.0.0-alpha6의 `Imaging` Javadoc은 그 주소에서 열렸다.

## 샘플이 보여 주는 호출

[샘플 페이지](https://commons.apache.org/proper/commons-imaging/sampleusage.html)는 소스 배포의 `org.apache.commons.imaging.examples` 패키지를 가리키고, 페이지 자체에는 호출 코드를 싣지 않는다. 사이트가 연결하는 GitHub의 공식 샘플 `SampleUsage.java`는 `Imaging` 클래스가 라이브러리의 단순한 입구라고 하고, File, 바이트 배열, InputStream을 같게 받는다고 적는다. 샘플은 동작하려면 변수를 먼저 채워야 한다고 주석으로 밝힌다.

이미지 읽기:

```java
final BufferedImage image1 = Imaging.getBufferedImage(imageBytes);
final BufferedImage image3 = Imaging.getBufferedImage(file);
final BufferedImage image4 = Imaging.getBufferedImage(is);
```

이미지 쓰기:

```java
final ImageFormat format = ImageFormats.PNG;
Imaging.writeImage(image, dst, format);
Imaging.writeImage(image, os, format);
```

크기, 정보, 형식, 메타데이터:

```java
final Dimension d = Imaging.getImageSize(imageBytes);
final ImageInfo imageInfo = Imaging.getImageInfo(imageBytes);
final ImageFormat imageFormat = Imaging.guessFormat(imageBytes);
final ImageMetadata metadata = Imaging.getMetadata(imageBytes);
final ICC_Profile iccProfile = Imaging.getIccProfile(imageBytes);
```

샘플은 색 타입이 회색조인지, 높이가 1000을 넘는지도 `ImageInfo`로 확인한다. ICC 프로파일 바이트, 이미지 파일 덤프, 형식 준수 요약도 같은 샘플에 있다.

같은 예제 패키지의 `ImageReadExample.java`는 TIFF를 `TiffImageParser`와 `TiffImagingParameters`로 읽는 예를 보여 준다. EXIF 읽기와 쓰기는 샘플 페이지가 `MetadataExample.java`와 `WriteExifMetadataExample.java`를 가리킨다.
