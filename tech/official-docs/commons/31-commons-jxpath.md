# Commons JXPath

확인일: 2027-01-02

공식 출처:

- https://commons.apache.org/proper/commons-jxpath/
- https://commons.apache.org/proper/commons-jxpath/apidocs/org/apache/commons/jxpath/package-summary.html
- https://commons.apache.org/proper/commons-jxpath/apidocs/org/apache/commons/jxpath/JXPathContext.html
- https://commons.apache.org/proper/commons-jxpath/dependency-info.html

## 무엇을 위한 라이브러리인가

[Commons JXPath](https://commons.apache.org/proper/commons-jxpath/)는 XPath 문법으로 Java Bean을 다루는 유틸리티다. `org.apache.commons.jxpath` 패키지는 XPath라는 표현 언어의 단순한 해석기를 정의한다. JXPath는 JavaBean, Map, 서블릿 컨텍스트, DOM, 그리고 이것들이 섞인 객체 그래프에 XPath 식을 적용한다.

XPath는 W3C가 표준화했고 XSLT와 XPointer에서 쓰인다.

확인 시점 릴리스는 1.4.0이다. 컴포넌트 홈에는 별도 사용자 가이드 링크가 없다. 패키지 설명은 구현을 고치지 않는 사용자에게 이 패키지만 있으면 되며, `JXPathContext`부터 보라고 한다. 사용 예는 그 클래스 Javadoc에 있다.

## Maven

```xml
<dependency>
  <groupId>commons-jxpath</groupId>
  <artifactId>commons-jxpath</artifactId>
  <version>1.4.0</version>
</dependency>
```

## 홈의 예

홈이 보여 주는 예:

```java
Address address = (Address) JXPathContext.newContext(vendor)
    .getValue("locations[address/zipCode='90210']/address");
```

같은 일을 Java로 쓰면 `vendor.getLocations()`를 순회하며 각 `Location`의 주소 우편번호가 `90210`인지 비교하는 반복문이 된다. JXPath는 그 탐색을 XPath 식 하나로 적는다.

## Javadoc의 사용 예

`JXPathContext` Javadoc은 Java 객체 그래프에 XPath를 적용하는 예를 여러 개 둔다.

빈 속성. `getValue("firstName")`은 이 경우 `getFirstName()` 호출과 같다.

```java
JXPathContext context = JXPathContext.newContext(emp);
String fName = (String) context.getValue("firstName");
```

중첩 빈. 경로의 `/`가 중첩 속성이다.

```java
JXPathContext context = JXPathContext.newContext(emp);
String sNumber = (String) context.getValue("homeAddress/streetNumber");
```

여러 결과. 여러 객체를 받을 때는 `getValue`가 아니라 `iterate`를 쓴다.

```java
JXPathContext context = JXPathContext.newContext(auth);
Iterator threeBooks = context.iterate("books[position() < 4]");
```

속성 설정:

```java
JXPathContext context = JXPathContext.newContext(emp);
context.setValue("address", addr);
context.setValue("address/zipCode", "90190");
```

없는 중간 노드를 만들려면 `AbstractFactory`를 만들어 컨텍스트에 설치하고, `setValue` 대신 `createPathAndSetValue()`를 호출한다. JXPath는 경로의 중간 노드가 null일 때만 팩토리를 호출하고, 이미 있는 노드는 덮어쓰지 않는다고 Javadoc이 적는다.

변수, 중첩 컨텍스트, 확장 함수 예는 같은 `JXPathContext` Javadoc의 이어지는 절에 있다.
