# Commons JEXL

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-jexl/
- https://commons.apache.org/proper/commons-jexl/apidocs/org/apache/commons/jexl3/package-summary.html
- https://commons.apache.org/proper/commons-jexl/dependency-info.html

## 무엇을 위한 라이브러리인가

[Commons JEXL](https://commons.apache.org/proper/commons-jexl/)은 JSTL의 Expression Language를 확장한 표현 언어다. 패키지 설명은 애플리케이션과 프레임워크에 동적 기능과 스크립트 기능을 넣기 쉽게 하는 라이브러리라고 한다.

진입점은 `JexlBuilder`로 만들고 설정하는 `JexlEngine`이다. 엔진은 스레드에 안전하고, 한 번 만들어 공유한다. 엔진은 단일 표현식 `JexlExpression`과 여러 문장 스크립트 `JexlScript`를 만들고, 변수 바인딩을 담은 `JexlContext`에 대해 평가한다. `JxltEngine`은 같은 엔진 위에 JSP/JSF와 비슷한 템플릿 계층을 더한다.

확인 시점 릴리스는 3.7.1이다.

## Maven

```xml
<dependency>
  <groupId>org.apache.commons</groupId>
  <artifactId>commons-jexl3</artifactId>
  <version>3.7.1</version>
</dependency>
```

## 3.7의 기본값

컴포넌트 홈은 3.7.0이 기존 애플리케이션을 파싱 시점에 깨뜨릴 수 있는 기본값 두 가지를 바꿨다고 한다.

- 기본 권한은 `SECURE`다. `java.lang`, `java.math`, `java.util`의 안전한 일부만 접근할 수 있고, 그 밖의 클래스는 명시적으로 허용하기 전에는 거부된다.
- 기본 기능은 `new(...)`, 전역 부작용, pragma, 애노테이션을 끄고, 렉시컬 스코프를 켠다. 루프는 스크립트에는 남고 표현식에는 없다. 꺼진 구문을 쓰는 스크립트는 컴파일할 때 `JexlException.Feature`를 던진다.

가장 빠른 이전은 `JexlConfigLoader`로 `jexl.yaml`을 읽는 것이다. 이 파일은 `RESTRICTED` 권한을 되돌리고 `new`, 루프, 부작용, 람다를 켜서 3.6 기본값에 맞춘다.

```java
try (InputStream in = getClass().getResourceAsStream("/jexl.yaml")) {
    JexlEngine jexl = JexlConfigLoader.load(in).create();
}
```

보안 고지는 `JexlPermissions.RESTRICTED`와 `SECURE`가 완전하지 않고, 신뢰할 수 없는 사용자 입력을 실행하기에 그 자체로 안전하다고 보면 안 된다고 한다. 신뢰할 수 없는 스크립트를 평가하는 애플리케이션은 필요한 클래스, 메서드, 필드만 허용하는 자체 허용 목록을 두고, `JexlPermissions.NONE`에서 조합한 뒤 `JexlPermissions.logging()`으로 감사하라고 한다.

## 짧은 예

```java
JexlEngine jexl = new JexlBuilder().create();
String jexlExp = "'Hello ' + name + ', your name has ' + name.length() + ' letters'";
JexlExpression e = jexl.createExpression(jexlExp);
JexlContext jc = new MapContext();
jc.set("name", "John");
Object o = e.evaluate(jc);
// 결과는 "Hello John, your name has 4 letters"
```

이 예는 `java.lang.String`과 산술만 쓰므로 기본 `SECURE` 권한에서 설정 없이 실행된다. 애플리케이션 클래스를 스크립트에 노출하려면 권한에 그 패키지를 명시적으로 더해야 한다. `JexlContext`에 인스턴스를 넣는 것만으로는 인트로스펙터가 그 클래스를 검사하는 문을 건너뛰지 않는다.

설정, 사용자 정의, 확장 방법은 패키지 Javadoc의 나머지 절을 본다.
