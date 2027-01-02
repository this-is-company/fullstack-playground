# Commons Configuration

확인일: 2027-01-02

공식 출처:

- https://commons.apache.org/proper/commons-configuration/
- https://commons.apache.org/proper/commons-configuration/userguide/user_guide.html
- https://commons.apache.org/proper/commons-configuration/userguide/quick_start.html
- https://commons.apache.org/proper/commons-configuration/dependency-info.html
- https://commons.apache.org/proper/commons-configuration/userguide/upgradeto2_0.html

## 무엇을 위한 라이브러리인가

[Commons Configuration](https://commons.apache.org/proper/commons-configuration/)은 Java 애플리케이션이 여러 원본에서 설정 데이터를 읽게 하는 공통 설정 인터페이스를 제공한다. 단일 값과 여러 값 설정 매개변수에 타입이 있는 접근을 제공한다.

```java
Double double = config.getDouble("number");
Integer integer = config.getInteger("number");
```

읽을 수 있는 원본은 properties 파일, XML, Windows INI, plist, JNDI, JDBC DataSource, 시스템 속성, 애플릿 매개변수, 서블릿 매개변수다. 설정 객체는 configuration builder로 만든다. 서로 다른 원본은 `CombinedConfigurationBuilder`와 `CombinedConfiguration`으로 섞는다. 원본을 더하려면 `AbstractConfiguration`이나 `AbstractHierarchicalConfiguration`을 확장한다.

새 프로젝트는 2016년에 처음 나온 2.x를 쓰고, Maven 좌표는 `org.apache.commons:commons-configuration2`다. 1.x 코드베이스는 더 이상 업데이트를 받지 않는다. 신뢰할 수 없는 설정 파일이나 API 입력에 기대는 서비스 거부 문제는 1.x 보안 모델 밖이라 고치지 않는다고 홈이 적는다. 1.x에서 2.x로 올릴 때는 import를 바꾸는 것부터 시작하고, 자세한 내용은 2.0 이전 가이드를 본다.

확인 시점 릴리스는 2.15.1이다.

## Maven

```xml
<dependency>
  <groupId>org.apache.commons</groupId>
  <artifactId>commons-configuration2</artifactId>
  <version>2.15.1</version>
</dependency>
```

## 빠른 시작

빠른 시작 가이드의 properties 예:

```properties
database.host = db.acme.com
database.port = 8199
database.user = admin
database.password = ???
database.timeout = 60000
```

```java
Configurations configs = new Configurations();
try {
    Configuration config = configs.properties(new File("config.properties"));
    // 설정 속성 접근
} catch (ConfigurationException cex) {
    // 실패
}
```

값 읽기:

```java
String dbHost = config.getString("database.host");
int dbPort = config.getInt("database.port");
String dbUser = config.getString("database.user");
String dbPassword = config.getString("database.password", "secret"); // 기본값
long dbTimeout = config.getLong("database.timeout");
```

키를 찾지 못하면 기본 동작은 null을 돌려준다. 원시 타입을 돌려주는 메서드는 null이 없으므로 예외를 던진다. 기본값을 넘기면 키가 없을 때 그 값을 쓴다.

## XML 읽기

빠른 시작의 XML 예 `paths.xml`은 같은 `path` 태그를 반복해 목록을 표현한다.

```xml
<?xml version="1.0" encoding="ISO-8859-1" ?>
<configuration>
  <processing stage="qa">
    <paths>
      <path>/data/path1</path>
      <path>/data/otherpath</path>
      <path>/var/log</path>
    </paths>
  </processing>
</configuration>
```

```java
Configurations configs = new Configurations();
XMLConfiguration config = configs.xml("paths.xml");
String stage = config.getString("processing[@stage]");
List<String> paths = config.getList(String.class, "processing.paths.path");
String secondPath = config.getString("processing.paths.path(1)");
```

키는 루트 요소를 빼고 중첩 태그 이름을 이어 만든다. 속성은 `[@stage]` 문법이다. 인덱스는 0부터다.

## 값 바꾸기와 저장

```java
config.setProperty("database.port", 8200);
config.addProperty("database.type", "production");
```

`addProperty`는 값을 더한다. 키가 이미 있으면 목록이 된다. `setProperty`는 기존 값을 덮어쓴다. 메모리의 변경을 파일에 남기려면 빌더로 설정을 연 뒤 `save()`한다.

```java
FileBasedConfigurationBuilder<XMLConfiguration> builder = configs.xmlBuilder("paths.xml");
XMLConfiguration config = builder.getConfiguration();
config.addProperty("newProperty", "newValue");
builder.save();
```

사용자 가이드는 properties, XML, 파일 기반 설정, 빌더, 보간, 표현식, 타입 변환을 장으로 나눈다. 전체 목차는 [user_guide.html](https://commons.apache.org/proper/commons-configuration/userguide/user_guide.html)에 있다.
