# Commons DbUtils

확인일: 2027-01-02

공식 출처:

- https://commons.apache.org/proper/commons-dbutils/
- https://commons.apache.org/proper/commons-dbutils/examples.html
- https://commons.apache.org/proper/commons-dbutils/dependency-info.html

## 무엇을 위한 라이브러리인가

[Commons DbUtils](https://commons.apache.org/proper/commons-dbutils/)는 JDBC를 더 쉽게 쓰게 하는 작은 클래스 모음이다. JDBC 자원 정리 코드는 단조롭고 실수하기 쉬워서, 이 클래스들이 정리 작업을 코드에서 걷어 내고 조회와 갱신만 남긴다.

홈이 드는 이점은 다음과 같다.

- 자원 누수 가능성을 줄인다. 올바른 JDBC 코드는 어렵지 않지만 시간이 들고 지루해서 연결 누수로 이어지기 쉽다.
- 영속성 코드가 더 짧고 분명해진다.
- JavaBean에 결과를 자동으로 채우는 기능이 있다. 홈의 이 설명은 페이지 앞부분에서 이어진다.

확인 시점 릴리스는 1.8.1이다.

## Maven

```xml
<dependency>
  <groupId>commons-dbutils</groupId>
  <artifactId>commons-dbutils</artifactId>
  <version>1.8.1</version>
</dependency>
```

## 핵심 클래스

예제 페이지는 라이브러리가 작아서 각 클래스의 Javadoc을 금방 볼 수 있다고 한다. 핵심은 `QueryRunner`와 `ResultSetHandler`다. 다른 DbUtils 클래스를 몰라도 이 둘로 이득을 볼 수 있다.

`DataSource`에서 연결을 받아 조회하는 공식 예:

```java
ResultSetHandler<Object[]> h = new ResultSetHandler<Object[]>() {
    public Object[] handle(ResultSet rs) throws SQLException {
        if (!rs.next()) {
            return null;
        }
        ResultSetMetaData meta = rs.getMetaData();
        int cols = meta.getColumnCount();
        Object[] result = new Object[cols];
        for (int i = 0; i < cols; i++) {
            result[i] = rs.getObject(i + 1);
        }
        return result;
    }
};

QueryRunner run = new QueryRunner(dataSource);
Object[] result = run.query(
    "SELECT * FROM Person WHERE name=?", h, "John Doe");
```

`DataSource`가 없으면 `Connection`을 직접 열고, 호출자가 닫는다.

```java
QueryRunner run = new QueryRunner();
Connection conn = ...; // 연결을 연다
try {
    Object[] result = run.query(
        conn, "SELECT * FROM Person WHERE name=?", h, "John Doe");
} finally {
    DbUtils.close(conn);
}
```

`DbUtils.close`는 null 검사를 호출자가 하지 않게 해 준다.

## 갱신

예제 페이지는 `update`로 삽입과 수정을 보여 준다.

```java
QueryRunner run = new QueryRunner(dataSource);
int inserts = run.update("INSERT INTO Person (name,height) VALUES (?,?)", "John Doe", 1.82);
int updates = run.update("UPDATE Person SET height=? WHERE name=?", 2.05, "John Doe");
```

오래 걸리는 호출은 `AsyncQueryRunner`를 쓴다. 메서드는 `QueryRunner`와 같고, 반환값은 `Callable`이다.

```java
AsyncQueryRunner asyncRun = new AsyncQueryRunner(dataSource);
Callable<Integer> callable = asyncRun.update("UPDATE Person SET height=? WHERE name=?", 2.05, "John Doe");
```

## Bean 핸들러

직접 구현한 핸들러 대신, 첫 행을 JavaBean으로 바꾸는 `BeanHandler`와 모든 행을 `List`로 바꾸는 `BeanListHandler`가 있다.

```java
QueryRunner run = new QueryRunner(dataSource);
ResultSetHandler<Person> h = new BeanHandler<Person>(Person.class);
Person p = run.query("SELECT * FROM Person WHERE name=?", h, "John Doe");

ResultSetHandler<List<Person>> listHandler = new BeanListHandler<Person>(Person.class);
List<Person> persons = run.query("SELECT * FROM Person", listHandler);
```

컬럼 이름은 빈 속성 이름과 대소문자를 무시하고 맞춘다. `firstname`은 `setFirstName()`으로 들어간다. 컬럼 이름에 Java 메서드에 쓰기 어려운 문자가 있으면 SQL에서 별칭을 주거나 `BeanProcessor`를 확장한다. 자세한 매핑은 [examples.html](https://commons.apache.org/proper/commons-dbutils/examples.html)의 Custom BeanProcessor 절을 본다.
