# Commons CSV

확인일: 2027-01-02

공식 출처:

- https://commons.apache.org/proper/commons-csv/
- https://commons.apache.org/proper/commons-csv/apidocs/index.html
- https://commons.apache.org/proper/commons-csv/apidocs/org/apache/commons/csv/package-summary.html
- https://commons.apache.org/proper/commons-csv/apidocs/org/apache/commons/csv/CSVPrinter.html
- https://commons.apache.org/proper/commons-csv/dependency-info.html

## 무엇을 위한 라이브러리인가

[Commons CSV](https://commons.apache.org/proper/commons-csv/)는 쉼표로 구분한 값(CSV) 형식의 여러 변형을 읽고 쓴다. 홈은 문서를 Javadoc Overview부터 읽으라고 한다. 패키지 설명은 CSV가 레거시 시스템이나 수동 가져오기의 인터페이스로 널리 쓰이고, RFC 4180이 형식을 정의하지만 방언이 많다고 한다. 공통 구조는 레코드가 새 줄에서 시작하고, 레코드는 값의 목록이라는 점이다. 모든 레코드의 값 개수가 같을 필요는 없다.

확인 시점 Commons 홈 릴리스는 1.14.1이고, 다운로드 페이지는 Java 8 이상을 요구한다. 컴포넌트 사이트의 dependency-info와 현재 Javadoc은 1.14.2-SNAPSHOT을 보여 주었다.

## Maven

홈 표 릴리스 기준:

```xml
<dependency>
  <groupId>org.apache.commons</groupId>
  <artifactId>commons-csv</artifactId>
  <version>1.14.1</version>
</dependency>
```

## 미리 정의된 형식

`CSVFormat`에 흔한 형식이 들어 있다. Overview가 나열하는 이름은 `DEFAULT`, `EXCEL`, `INFORMIX_UNLOAD`, `INFORMIX_UNLOAD_CSV`, `MONGODB_CSV`, `MONGODB_TSV`, `MYSQL`, `ORACLE`, `POSTGRESQL_CSV`, `POSTGRESQL_TEXT`, `RFC4180`, `TDF`다.

- `DEFAULT`: RFC 4180과 비슷하지만 빈 줄을 허용
- `EXCEL`: Microsoft Excel CSV
- `RFC4180`: RFC 4180
- `TDF`: 탭으로 구분한 형식
- `MYSQL`, `ORACLE`, `POSTGRESQL_CSV`, `POSTGRESQL_TEXT`: 각 데이터베이스 도구의 형식

사용자 정의 형식은 fluent API로 만든다.

## 읽기

형식을 고른 뒤 파싱한다. Excel CSV를 읽는 공식 예:

```java
Reader in = new FileReader("path/to/file.csv");
Iterable<CSVRecord> records = CSVFormat.EXCEL.parse(in);
for (CSVRecord record : records) {
    String lastName = record.get("Last Name");
    String firstName = record.get("First Name");
}
```

사용자 정의 형식 예:

```java
CSVFormat myFormat = CSVFormat.DEFAULT.builder()
    .setCommentMarker('#')
    .setEscape('+')
    .setIgnoreSurroundingSpaces(true)
    .setQuote('"')
    .setQuoteMode(QuoteMode.ALL)
    .get();
```

BOM으로 시작하는 파일은 Commons IO의 `BOMInputStream`으로 처리하는 예를 Overview가 보여 준다.

```java
try (Reader reader = new InputStreamReader(BOMInputStream.builder()
        .setPath(path)
        .get(), "UTF-8");
     CSVParser parser = CSVFormat.EXCEL.builder()
        .setHeader()
        .get()
        .parse(reader)) {
    for (CSVRecord record : parser) {
        String string = record.get("ColumnA");
    }
}
```

## 쓰기

`CSVPrinter` Javadoc의 쓰기 예:

```java
try (CSVPrinter printer = new CSVPrinter(new FileWriter("csv.txt"), CSVFormat.EXCEL)) {
    printer.printRecord("id", "userName", "firstName", "lastName", "birthday");
    printer.printRecord(1, "john73", "John", "Doe", LocalDate.of(1973, 9, 15));
    printer.println();
    printer.printRecord(2, "mary", "Mary", "Meyer", LocalDate.of(1985, 3, 29));
}
```

이 코드는 `csv.txt`에 헤더와 두 레코드를 쓰고, `println()`이 빈 줄을 하나 넣는다. `printRecord`는 레코드 구분자를 붙이므로 그 뒤에 `println()`을 호출할 필요는 없다. 값은 필요할 때 따옴표로 감싸고, 따옴표와 줄바꿈은 이스케이프한다. 주석은 `printComment`로 넣으며, 형식에 주석이 꺼져 있으면 아무 것도 쓰지 않는다. 여러 레코드와 JDBC `ResultSet`은 `printRecords`를 본다. 나머지 형식 옵션은 `CSVFormat`과 `CSVRecord` 문서를 본다.
