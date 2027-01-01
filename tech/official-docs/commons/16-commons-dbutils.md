# Commons DbUtils

확인일: 2027-01-01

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

`DbUtils.close`는 null 검사를 호출자가 하지 않게 해 준다. 갱신, Bean 핸들러, 나머지 예는 [examples.html](https://commons.apache.org/proper/commons-dbutils/examples.html)에 이어진다.
