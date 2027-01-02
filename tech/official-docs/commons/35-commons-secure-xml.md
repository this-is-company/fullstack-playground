# Commons Secure XML

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-secure-xml/
- https://commons.apache.org/proper/commons-secure-xml/apidocs/index.html
- https://commons.apache.org/proper/commons-secure-xml/apidocs/org/apache/commons/xml/secure/package-summary.html
- https://commons.apache.org/proper/commons-secure-xml/dependency-info.html
- https://commons.apache.org/

## 무엇을 위한 라이브러리인가

[Commons Secure XML](https://commons.apache.org/proper/commons-secure-xml/)은 기본이 안전한 JAXP 팩토리 생성을 제공한다. 기본 JDK와 외부 JAXP 구현 사이에서 XXE를 막는 방법이 구현마다 다른 차이를 감춘다. Commons 홈의 설명도 같다.

XML을 파싱하는 Java 라이브러리는 사용자 코드에 팩토리를 넘기기 전에 JAXP를 안전하게 만들어야 하고, 프로젝트마다 같은 보안 조각을 복사해 왔다. 그 조각은 깨지기 쉽다. 팩토리를 안전하게 만드는 속성과 기능은 표준화되어 있지 않고, JAXP 구현마다 조금씩 다르며, 모르는 값을 설정하면 예외가 나고 호출자가 그 예외를 삼키는 일이 흔하다.

확인 시점 Commons 홈 표의 릴리스는 1.7이다. 컴포넌트 사이트 게시 버전, Javadoc, dependency-info는 1.1.1을 보여 주었다. 좌표와 버전은 사용 전에 두 공식 페이지를 다시 확인한다.

컴포넌트 홈은 전체 문서로 Javadoc Overview의 TL;DR, Javadoc Overview, 패키지 요약, 프로젝트 보고를 가리킨다. 별도 사용자 가이드 파일은 없다.

## Maven

컴포넌트 dependency-info가 보여 준 좌표:

```xml
<dependency>
  <groupId>org.apache.commons</groupId>
  <artifactId>commons-secure-xml</artifactId>
  <version>1.1.1</version>
</dependency>
```

Commons 홈 표는 같은 확인일에 1.7을 적는다. 어느 쪽이 받을 릴리스인지는 다운로드 페이지에서 다시 확인한다.

## 사용법

Javadoc Overview의 TL;DR은 XML 처리를 안전하게 하려면 JAXP 팩토리 메서드를 Commons Secure XML로 바꾸라고 한다.

| JAXP | Commons Secure XML |
| --- | --- |
| `javax.xml.parsers.DocumentBuilderFactory` | `org.apache.commons.xml.secure.SecureDocumentBuilderFactory` |
| `javax.xml.parsers.SAXParserFactory` | `org.apache.commons.xml.secure.SecureSAXParserFactory` |
| `javax.xml.validation.SchemaFactory` | `org.apache.commons.xml.secure.SecureSchemaFactory` |
| `javax.xml.transform.TransformerFactory` | `org.apache.commons.xml.secure.SecureTransformerFactory` |
| `javax.xml.stream.XMLInputFactory` | `org.apache.commons.xml.secure.SecureXMLInputFactory` |
| `javax.xml.xpath.XPathFactory` | `org.apache.commons.xml.secure.SecureXPathFactory` |

같은 이전을 위한 OpenRewrite recipe도 문서에 있다. Overview는 이 클래스들이 원래 팩토리를 감싸는 래퍼라고 설명하고, 지원 런타임, 지원 구현, 스타일시트와 스키마, 캐시와 스레드 안전, 설정, resolver, JAXP 1.5 외부 접근 속성을 쓰지 않는 이유, JAXB를 SAX 또는 StAX로 안전하게 읽는 방법을 이어서 다룬다.
