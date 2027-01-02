# Commons Validator

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-validator/
- https://commons.apache.org/proper/commons-validator/apidocs/org/apache/commons/validator/package-summary.html
- https://commons.apache.org/proper/commons-validator/apidocs/org/apache/commons/validator/routines/package-summary.html
- https://commons.apache.org/proper/commons-validator/dependency-info.html

## 무엇을 위한 라이브러리인가

[Commons Validator](https://commons.apache.org/proper/commons-validator/)는 전자적으로 받거나 사용자가 입력한 데이터의 무결성을 확인할 때 생기는 공통 문제를 다룬다. 같은 데이터에 로케일마다 다른 검증 규칙을 적용해야 하면 일이 더 복잡해지고, 오류 메시지도 로케일마다 달라질 수 있다. 이 패키지는 검증 규칙의 개발과 유지보수를 빠르게 하려는 것이다. Commons 홈의 한 줄 설명은 XML 파일에 검증기와 검증 규칙을 정의하는 프레임워크라고 한다.

확인 시점 릴리스는 1.11.0이다.

## Maven

```xml
<dependency>
  <groupId>commons-validator</groupId>
  <artifactId>commons-validator</artifactId>
  <version>1.11.0</version>
</dependency>
```

## 두 갈래

`org.apache.commons.validator` 패키지는 XML 파일을 바탕으로 JavaBean을 검증한다. `org.apache.commons.validator.routines`는 독립 검증 루틴을 담는다.

routines 패키지 설명은 Commons Validator가 두 가지 목적을 가진다고 한다.

- 표준적이고 독립적인 검증 루틴과 함수를 제공한다.
- 검증을 위한 작은 프레임워크를 제공한다.

1.3.0부터 이 두 관심사를 나누었고, routines가 표준 검증 루틴의 위치다. 이 패키지의 내용은 프레임워크에 의존하지 않으며 따로 쓸 수 있다.

routines 문서의 목차는 날짜와 시각, 숫자, 통화, 백분율, 정규식, 검사 숫자, IBAN, ISBN, IP 주소, 전자우편 주소, URL, 도메인 이름을 다룬다.

## 날짜 검증 예

날짜가 유효한지만 보려면 `isValid()`를, 검증한 뒤 `java.util.Date`로 바꾸려면 `validate()`를 쓴다.

```java
DateValidator validator = DateValidator.getInstance();
Date fooDate = validator.validate(fooString, "dd/MM/yyyy");
if (fooDate == null) {
    // 유효한 날짜가 아님
    return;
}
```

`isValid`는 값만 받는 형태, 패턴을 받는 형태, `Locale`을 받는 형태, 패턴과 `Locale`을 함께 받는 형태가 있다. 숫자와 다른 검증기도 같은 방식으로 각 절의 Javadoc 설명을 따른다.

XML 규칙 프레임워크의 설정 파일 형식과 `Validator` 실행 방법은 `org.apache.commons.validator` 패키지 설명을 본다.
