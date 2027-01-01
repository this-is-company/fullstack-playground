# Commons RDF

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-rdf/
- https://commons.apache.org/proper/commons-rdf/introduction.html
- https://commons.apache.org/proper/commons-rdf/userguide.html
- https://commons.apache.org/proper/commons-rdf/dependency-info.html
- https://commons.apache.org/

## 무엇을 위한 라이브러리인가

[Commons RDF](https://commons.apache.org/proper/commons-rdf/)는 JVM 위의 시스템이 구현할 수 있는 RDF 1.1의 공통 구현을 목표로 한다. 동기는 역사적으로 맞지 않던 API를 고치는 것이다. RDF 1.1 개념을 공통 Java 인터페이스로 드러내기 위한 인터페이스 모음이다.

초기 단계는 RDF 1.1 핵심 개념의 일부, 즉 URI/IRI, 빈 노드, 리터럴, 트리플, 그래프에 집중한다. 타입은 안전하고 범용적이지 않은 API로 RDF 1.1을 다루는 것이 목표다. 이후 단계에서 Dataset과 Quad 인터페이스를 정의할 수 있다고 홈이 적는다.

확인 시점 Commons 홈 릴리스는 0.5.0이고, 컴포넌트 홈도 2017-12-23에 0.5.0이 나왔다고 적는다. dependency-info는 0.6.0-SNAPSHOT과 parent `commons-rdf-parent`를 보여 주었다.

## Maven

입문 튜토리얼은 Maven Central에서 JAR를 받을 수 있다고 하고, 내장 simple 구현을 쓴다. 튜토리얼이 클래스패스에 넣으라고 하는 0.5.0 JAR는 `commons-rdf-api`와 `commons-rdf-simple`이다. 사용자 가이드는 Maven에서 `commons-rdf-simple` 의존을 넣으라고 안내한다.

```xml
<dependency>
  <groupId>org.apache.commons</groupId>
  <artifactId>commons-rdf-simple</artifactId>
  <version>0.5.0</version>
</dependency>
```

구현이 여러 개 있으므로, 다른 구현을 쓰면 해당 모듈을 고른다.

## 입문 튜토리얼

튜토리얼은 Open JDK 8, Java 8 또는 그에 준하는 환경이 필요하다고 한다. RDF 자체의 긴 설명은 W3C RDF 1.1 Primer를 보라고 한다.

API import와 simple 구현:

```java
import org.apache.commons.rdf.api.*;
import org.apache.commons.rdf.simple.SimpleRDF;

RDF rdf = new SimpleRDF();
```

`RDF` 팩토리로 IRI, 빈 노드, 리터럴, 트리플, 그래프를 만드는 이어지는 예는 [introduction.html](https://commons.apache.org/proper/commons-rdf/introduction.html)에 있다. 구현 선택과 Maven 사용은 [userguide.html](https://commons.apache.org/proper/commons-rdf/userguide.html)을 본다.
