# Commons DBCP

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-dbcp/
- https://commons.apache.org/proper/commons-dbcp/guide/index.html
- https://commons.apache.org/proper/commons-dbcp/dependency-info.html
- https://commons.apache.org/proper/commons-dbcp/apidocs/org/apache/commons/dbcp2/package-summary.html

## 무엇을 위한 라이브러리인가

[Commons DBCP](https://commons.apache.org/proper/commons-dbcp/)는 데이터베이스 연결 풀 서비스를 제공한다. 사용자마다 새 연결을 만들면 시간이 오래 걸릴 수 있고, 공개 인터넷 애플리케이션에서는 동시 사용자 수가 커 연결을 사용자마다 여는 방식이 현실적이지 않다. 그래서 애플리케이션이 DBMS에 로그인하고, 열린 연결 풀을 현재 사용자가 나눠 쓴다. 어느 순간에 요청을 처리하는 사용자는 전체의 작은 비율이고, 데이터베이스 연결이 필요한 때도 요청을 처리하는 동안이다.

확인 시점 릴리스는 2.14.0이다. 패키지는 `org.apache.commons.dbcp2`다. 풀 자체는 Commons Pool의 `ObjectPool`을 쓴다.

## Maven

```xml
<dependency>
  <groupId>org.apache.commons</groupId>
  <artifactId>commons-dbcp2</artifactId>
  <version>2.14.0</version>
</dependency>
```

## 패키지 설명의 사용 방식

`org.apache.commons.dbcp2` Javadoc은 대화 형식으로 사용법을 설명한다.

풀에 접근하는 주된 방법은 Driver로 쓰거나 DataSource로 쓰는 것이다. `PoolingDriver` 또는 `PoolingDataSource`를 만든다. 그 인터페이스를 쓰면 JDBC 객체를 평소처럼 쓰고, `Connection`을 닫으면 풀로 돌아간다.

`PoolingDriver`와 `PoolingDataSource`는 `ObjectPool`을 받는다. `ObjectPool`은 Commons Pool에 있고, `GenericObjectPool`, `ProxiedObjectPool`, `SoftReferenceObjectPool` 같은 구현을 쓰거나 직접 만들 수 있다.

연결을 만들고 수명을 관리하는 팩토리는 `PoolableConnectionFactory`다. 실제 데이터베이스 연결은 직접 만들지 않고 `ConnectionFactory`에 맡긴다. 제공되는 `ConnectionFactory` 구현은 다음과 같다.

- `DriverManagerConnectionFactory`: `DriverManager`로 연결
- `DriverConnectionFactory`: `Driver`로 연결
- `DataSourceConnectionFactory`: `DataSource`로 연결

`PoolableConnectionFactory`에 `ObjectPool`을 넘기면, 그 풀의 `PooledObjectFactory`로 스스로 등록한다.

Javadoc이 보여 주는 조립 예:

```java
GenericObjectPool connectionPool = new GenericObjectPool(null);
ConnectionFactory connectionFactory = new DriverManagerConnectionFactory(
    "jdbc:some:connect:string", "userName", "password");
ObjectName oName = new ObjectName("MyTests:DataSource=test"); // JMX를 쓰지 않으면 null
PoolableConnectionFactory poolableConnectionFactory =
    new PoolableConnectionFactory(connectionFactory, oName);
PoolingDataSource dataSource = new PoolingDataSource(connectionPool);
```

같은 패키지에는 더 단순한 진입점으로 `BasicDataSource`와, JNDI에서 설정으로 `BasicDataSource`를 만드는 `BasicDataSourceFactory`가 있다. 설정 항목과 세부 동작은 개발자 가이드와 클래스 Javadoc을 본다.

가이드 페이지 [guide/index.html](https://commons.apache.org/proper/commons-dbcp/guide/index.html)은 확인일에 열렸지만, 본문 추출에서는 사이트 탐색이 앞에 많이 남아 있었다. 사용 설명의 중심은 패키지 Javadoc의 대화형 개요다.
