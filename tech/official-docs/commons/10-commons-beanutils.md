# Commons BeanUtils

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-beanutils/
- https://commons.apache.org/
- https://javadoc.io/doc/commons-beanutils/commons-beanutils/1.11.0/index.html
- https://javadoc.io/doc/org.apache.commons/commons-beanutils2/2.0.0-M2/index.html
- https://javadoc.io/doc/org.apache.commons/commons-beanutils2/2.0.0-M2/org/apache/commons/beanutils2/package-summary.html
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

Bean Collections는 BeanUtils와 Commons Collections를 합쳐 빈의 컬렉션을 다룬다. `BeanComparator`가 여기에 속한다.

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

새 코드에서 어느 줄을 쓸지는 홈 표와 애플리케이션의 Collections 버전에 맞춘다. 2.X는 마일스톤이다.

## 패키지

2.0.0-M2 Javadoc이 나열하는 패키지:

| 패키지 | 설명 |
| --- | --- |
| `org.apache.commons.beanutils2` | JavaBeans 속성을 가져오고 설정하며, 빈 속성을 동적으로 정의하고 접근 |
| `org.apache.commons.beanutils2.converters` | 시작 시 `ConvertUtils`에 등록되는 `Converter` 구현 |
| `org.apache.commons.beanutils2.expression` | `Resolver`와 구현 |
| `org.apache.commons.beanutils2.locale` | 로케일을 아는 BeanUtils 확장 |
| `org.apache.commons.beanutils2.locale.converters` | 로케일용 변환기 |
| `org.apache.commons.beanutils2.sql` | `java.sql`에 의존하는 코드 |
| `org.apache.commons.beanutils2.sql.converters` | SQL 변환기 |
| `org.apache.commons.beanutils2.sql.converters.locale` | SQL 로케일 변환기 |

1.X 패키지 이름은 `org.apache.commons.beanutils`다. 컴포넌트 사이트의 현재 `apidocs`는 2.x를 가리키고, 1.11.0 Javadoc은 javadoc.io 링크에 있다.

## 공식 예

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

속성을 이름으로 읽고 쓰는 일반 API는 `BeanUtilsBean`, `PropertyUtils` 계열의 Javadoc을 본다. 컴포넌트 홈은 사용 가이드 본문보다 릴리스와 Javadoc 링크를 중심으로 안내한다.
