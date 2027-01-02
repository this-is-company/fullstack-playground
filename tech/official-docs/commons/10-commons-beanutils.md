# Commons BeanUtils

확인일: 2027-01-02

공식 출처:

- https://commons.apache.org/proper/commons-beanutils/
- https://commons.apache.org/
- https://commons.apache.org/proper/commons-beanutils/apidocs/org/apache/commons/beanutils2/package-summary.html
- https://javadoc.io/doc/commons-beanutils/commons-beanutils/1.11.0/index.html
- https://javadoc.io/doc/org.apache.commons/commons-beanutils2/2.0.0-M2/index.html
- https://commons.apache.org/proper/commons-beanutils/dependency-info.html

## 무엇을 위한 라이브러리인가

[Commons BeanUtils](https://commons.apache.org/proper/commons-beanutils/)는 JavaBeans 이름 규칙의 getter와 setter를 동적으로 다루게 해 주는, 리플렉션과 인트로스펙션 API의 쓰기 쉬운 래퍼다. Java의 `java.lang.reflect`와 `java.beans`는 이해하고 쓰기 복잡할 수 있다.

홈이 드는 사용 예는 다음과 같다.

- Java 객체 모델과 상호 작용하는 스크립트 언어. Bean Scripting Framework 같은 것
- JSP나 Velocity 같은 템플릿 언어 처리기
- JSP와 XSP용 커스텀 태그 라이브러리
- Ant 빌드 스크립트, 웹 애플리케이션 배포 서술자, Tomcat `server.xml` 같은 XML 설정

Commons 홈 표는 BeanUtils 1.X 1.11.0과 BeanUtils 2.X 2.0.0-M2를 따로 보여 준다. 컴포넌트 사이트의 게시 버전은 확인일에 2.0.0-M2였다.

## 1.x와 2.x

1.7.x와 1.8.x는 `commons-beanutils.jar`, core jar, bean-collections jar로 나뉘어 배포되었다. 1.9.0부터는 다시 jar 하나다. 메인 jar는 Commons Collections에 선택적으로 의존한다.

2.0.0은 Commons Collections 의존을 3에서 4로 올린다. Collections 4가 패키지를 `org.apache.commons.collections4`로 바꿨고, BeanUtils API 일부가 Collections 타입을 드러내므로 BeanUtils 2는 패키지를 `org.apache.commons.beanutils`에서 `org.apache.commons.beanutils2`로 바꾼다. 2.0.x는 1.x와 바이너리 호환이 아니지만 옮기기는 쉽고, Java 8 이상이 필요하다.

패키지 설명은 런타임 클래스패스에 Commons Logging과 Commons Collections가 필요하다고 한다. Bean Collections는 BeanUtils와 Commons Collections를 합쳐 빈의 컬렉션을 다룬다. `BeanComparator`가 여기에 속한다.

## Maven

1.X. Commons 홈의 Central 링크는 `commons-beanutils` / `commons-beanutils` / 1.11.0이다.

```xml
<dependency>
  <groupId>commons-beanutils</groupId>
  <artifactId>commons-beanutils</artifactId>
  <version>1.11.0</version>
</dependency>
```

2.X. 컴포넌트 dependency-info 페이지의 좌표:

```xml
<dependency>
  <groupId>org.apache.commons</groupId>
  <artifactId>commons-beanutils2</artifactId>
  <version>2.0.0-M2</version>
</dependency>
```

새 코드에서 어느 줄을 쓸지는 홈 표와 애플리케이션의 Collections 버전에 맞춘다. 2.X는 마일스톤이다. 아래 사용 예는 2.0.0-M2 패키지 설명의 이름을 따른다. 1.X에서는 패키지를 `org.apache.commons.beanutils`로 읽는다.

## 속성 종류

패키지 설명은 속성 타입을 세 갈래로 나눈다.

- Simple: 값 하나. 원시 타입, `String`, 또는 더 복잡한 객체
- Indexed: 같은 타입의 순서 있는 모음. BeanUtils는 `List`도 indexed로 본다
- Mapped: 값이 `Map`인 속성. 문자열 키로 개별 값을 읽고 쓴다. 표준 JavaBeans API의 확장이다

컴파일 시점에 빈 클래스와 속성을 알면 보통 getter를 직접 호출한다. 실행 중에 클래스와 속성 이름이 정해지면 `PropertyUtils`를 쓴다.

## 단순, 인덱스, 맵 속성

패키지 설명의 단순 속성 예. `Employee`에 `firstName`, `lastName`이 있다고 가정한다.

```java
Employee employee = ...;
String firstName = (String)
  PropertyUtils.getSimpleProperty(employee, "firstName");
String lastName = (String)
  PropertyUtils.getSimpleProperty(employee, "lastName");
PropertyUtils.setSimpleProperty(employee, "firstName", firstName);
PropertyUtils.setSimpleProperty(employee, "lastName", lastName);
```

인덱스 속성은 속성 이름에 대괄호를 넣거나, 인덱스를 별도 인자로 넘긴다. 속성 이름에 붙이는 아래첨자는 정수 상수만 허용된다. 실행 중에 인덱스를 계산하면 문자열을 이어 붙인다.

```java
int index = ...;
String name = "subordinate[" + index + "]";
Employee subordinate = (Employee)
  PropertyUtils.getIndexedProperty(employee, name);

Employee same = (Employee)
  PropertyUtils.getIndexedProperty(employee, "subordinate", index);
```

맵 속성은 괄호 안의 문자열 키를 쓰거나, 키를 별도 인자로 넘긴다.

```java
Address address = ...;
PropertyUtils.setMappedProperty(employee, "address(home)", address);
PropertyUtils.setMappedProperty(employee, "address", "home", address);
```

## 중첩 속성

중첩 속성은 경로의 속성 이름을 `.`으로 잇는다. 집 주소의 `city`를 읽는 직접 호출 `employee.getAddress("home").getCity()`에 대응하는 예:

```java
String city = (String)
  PropertyUtils.getNestedProperty(employee, "address(home).city");
```

단순, 인덱스, 맵, 중첩을 섞은 경로는 `PropertyUtils.getProperty`와 `setProperty`로 다룬다.

`BeanUtils` 쪽 메서드는 값을 문자열로 다루고 `ConvertUtils`로 변환하는 점이 `PropertyUtils`와 다르다. 변환기 등록과 DynaBean은 같은 패키지 설명의 이후 절을 본다.

## class 속성

홈은 1.9.4부터 `class` 속성을 기본으로 막는지 보여 주는 예를 싣는다. 아래는 그 페이지의 2.x 이름 예다.

```java
public void testSuppressClassPropertyByDefault() throws Exception {
    final BeanUtilsBean bub = new BeanUtilsBean();
    final AlphaBean bean = new AlphaBean();
    try {
        bub.getProperty(bean, "class");
        fail("Could access class property!");
    } catch (final NoSuchMethodException ex) {
        // ok
    }
}
```

1.9.3 동작을 되돌리려면 `bub.getPropertyUtils().removeBeanIntrospector(SuppressPropertiesBeanIntrospector.SUPPRESS_CLASS)`를 호출하는 예가 같은 페이지에 있다. CVE-2019-10086은 1.9.3 이전에서 `class` 속성을 기본으로 막지 않았던 문제이며, 완화는 1.9.4로 올리는 것이다.
