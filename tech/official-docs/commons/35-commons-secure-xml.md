# Commons Secure XML

확인일: 2027-01-02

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

Overview는 이미 쓰는 API에 맞는 팩토리 메서드를 고르면 되고, 다른 설정은 필요 없다고 한다. 보안된 팩토리에서는 DTD, 엔티티, 스키마, 스타일시트 같은 외부 참조를 가져오지 않고 빈 내용으로 해석하므로, 그 참조 없이 파싱이 이어진다.

지원 런타임은 OpenJDK 8 이상, 또는 그로부터 만든 JDK, 또는 Android API 26 이상이다. 보안 보장은 OpenJDK 계열에서만 정의된다. Android는 `FEATURE_SECURE_PROCESSING`을 지원하지 않아 best-effort로 막고, `XmlPullParser`는 JAXP가 아니어서 지원하지 않는다.

기본으로 인식하는 구현은 기본 JDK JAXP, Apache Xerces 2.x, Woodstox, Saxon-HE다. 묶인 레시피가 없는 구현이면 팩토리 메서드가 지원하지 않는 클래스 이름을 담은 `IllegalStateException`을 던진다. 새 구현 지원은 라이브러리 코드 변경이 필요하다.

DOM:

```java
import org.w3c.dom.Document;
import org.apache.commons.xml.secure.SecureDocumentBuilderFactory;

Document doc = SecureDocumentBuilderFactory.newNSDocumentBuilder().parse(inputStream);
```

SAX:

```java
SecureSAXParserFactory.newNSSAXParser().parse(inputStream, myDefaultHandler);
SecureSAXParserFactory.newNSXMLReader(myContentHandler).parse(new InputSource(inputStream));
```

StAX:

```java
XMLStreamReader reader = SecureXMLInputFactory.newInstance().createXMLStreamReader(inputStream);
```

XSLT, XPath, 스키마 검증:

```java
SecureTransformerFactory.newInstance()
        .newTransformer(new StreamSource(stylesheet))
        .transform(new StreamSource(inputStream), new StreamResult(outputStream));

NodeList hits = (NodeList) SecureXPathFactory.newInstance()
        .newXPath()
        .evaluate("//item", doc, XPathConstants.NODESET);

SecureSchemaFactory.newInstance(XMLConstants.W3C_XML_SCHEMA_NS_URI)
        .newSchema(new StreamSource(xsdStream))
        .newValidator()
        .validate(new StreamSource(inputStream));
```

돌려주는 팩토리는 보통 원래 구현을 감싼 래퍼이므로, 구현 클래스 타입으로 캐스트할 수 없다. 라이브러리 안에 캐시나 풀은 없다. 팩토리는 보통 스레드에 안전하지 않으므로 스레드마다 만들거나 밖에서 동기화한다. 문서를 많이 파싱할 때는 팩토리보다 파서를 재사용하고, 문서 사이에 `reset()`을 호출하라고 Overview가 적는다.

스타일시트와 스키마는 구현이 내부에서 고른 파서가 읽으므로 보안되지 않을 수 있다. 신뢰할 수 있는 입력으로 다루거나, 보안된 파서로 먼저 읽어 `DOMSource`나 `SAXSource`로 넘긴다. 외부 참조를 빈 내용으로 넘기지 않고 거부하려면, 팩토리에 더 엄격한 기능을 켜거나 던지는 resolver를 설치한다.

같은 이전을 위한 OpenRewrite recipe도 문서에 있다.
