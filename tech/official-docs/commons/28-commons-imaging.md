# Commons Imaging

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-imaging/
- https://commons.apache.org/proper/commons-imaging/gettingstarted.html
- https://commons.apache.org/proper/commons-imaging/sampleusage.html
- https://commons.apache.org/proper/commons-imaging/dependency-info.html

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

## 샘플

샘플 페이지는 소스 배포의 `org.apache.commons.imaging.examples` 패키지를 가리킨다.

- `ImageWriteExample.java`: 이미지 쓰기
- `ImageReadExample.java`: 이미지 읽기
- `SampleUsage.java`: 여러 예
- `MetadataExample.java`: GPS, 촬영 일시 같은 JPEG EXIF 메타데이터 읽기
- `WriteExifMetadataExample.java`: JPEG EXIF 메타데이터 쓰기

샘플 페이지 자체에는 짧은 호출 코드가 없고, 예제 클래스 이름을 안내한다. 실제 호출은 그 예제와 Javadoc을 본다.
