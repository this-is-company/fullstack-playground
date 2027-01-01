# Commons JXPath

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-jxpath/
- https://commons.apache.org/proper/commons-jxpath/apidocs/index.html
- https://commons.apache.org/proper/commons-jxpath/dependency-info.html

## 무엇을 위한 라이브러리인가

[Commons JXPath](https://commons.apache.org/proper/commons-jxpath/)는 XPath 문법으로 Java Bean을 다루는 유틸리티다. `org.apache.commons.jxpath` 패키지는 XPath라는 표현 언어의 단순한 해석기를 정의한다. JXPath는 JavaBean, Map, 서블릿 컨텍스트, DOM, 그리고 이것들이 섞인 객체 그래프에 XPath 식을 적용한다.

XPath는 W3C가 표준화했고 XSLT와 XPointer에서 쓰인다.

확인 시점 릴리스는 1.4.0이다. 컴포넌트 홈에는 별도 사용자 가이드 링크가 없고, 홈의 짧은 예와 Javadoc이 사용 문서다.

## Maven

```xml
<dependency>
  <groupId>commons-jxpath</groupId>
  <artifactId>commons-jxpath</artifactId>
  <version>1.4.0</version>
</dependency>
```

## 사용 예

홈이 보여 주는 예:

```java
Address address = (Address) JXPathContext.newContext(vendor)
    .getValue("locations[address/zipCode='90210']/address");
```

같은 일을 Java로 쓰면 `vendor.getLocations()`를 순회하며 각 `Location`의 주소 우편번호가 `90210`인지 비교하는 반복문이 된다. JXPath는 그 탐색을 XPath 식 하나로 적는다.

`JXPathContext.newContext`로 그래프의 시작 객체를 감싸고, `getValue`로 식을 평가한다. 값을 바꾸거나 반복하는 API는 Javadoc을 본다.
