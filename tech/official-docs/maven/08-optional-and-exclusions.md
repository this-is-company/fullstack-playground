# 선택 의존성과 의존성 제외

확인일: 2027-01-02

공식 출처:

- https://maven.apache.org/guides/introduction/introduction-to-optional-and-excludes-dependencies.html
- https://maven.apache.org/guides/introduction/introduction-to-dependency-mechanism.html

이 페이지는 선택 의존성과 의존성 제외가 무엇인지, 언제 어떻게 쓰는지를 설명한다. 제외를 POM 전체가 아니라 의존성마다 두는 이유도 적는다. 둘 다 임시 해결책이라고 가이드가 말한다. 가능하면 기능을 하위 모듈로 나누는 편이 낫다.

## 선택 의존성

프로젝트를 하위 모듈로 나눌 수 없을 때 선택 의존성을 쓴다. 어떤 의존성은 특정 기능에만 필요하고, 그 기능을 쓰지 않으면 필요 없다. 이상적으로는 그 기능을 핵심 프로젝트에 의존하는 하위 모듈로 나누고, 그 하위 모듈은 선택 없는 의존성만 가진다.

나눌 수 없으면 그 의존성을 선택으로 선언한다. 관련 기능을 쓰려는 사용자는 자기 프로젝트에 그 선택 의존성을 다시 선언해야 한다.

선택 의존성은 공간과 메모리를 줄인다. 라이선스를 어기거나 클래스패스 문제를 일으키는 jar가 WAR, EAR, fat jar 등에 들어가는 것을 막는다.

의존성 선언의 `<optional>`을 `true`로 두면 선택 의존성이다. 값은 `true` 또는 `false`만 쓴다.

```xml
<dependency>
  <groupId>sample.ProjectA</groupId>
  <artifactId>Project-A</artifactId>
  <version>1.0</version>
  <scope>compile</scope>
  <optional>true</optional>
</dependency>
```

Project-A가 Project-B를 선택으로 선언해도, A를 빌드할 때는 B가 A의 클래스패스에 들어간다. 다른 프로젝트 Project-X가 Project-A를 의존하면 선택의 효과가 난다. Project-B는 X의 클래스패스에 들어가지 않는다. X가 B를 쓰려면 X의 POM에 B를 직접 선언해야 한다.

예: Hibernate와 비슷한 프로젝트 X2가 MySQL, PostgreSQL, 여러 Oracle 버전을 지원한다고 하자. 각 DB는 드라이버 jar가 컴파일 때 필요하다. X2를 빌드할 때는 모든 드라이버가 필요하지만, X2를 쓰는 프로젝트는 보통 DB 하나만 쓴다. X2가 드라이버를 선택으로 선언하면, X2를 직접 의존해도 지원 드라이버가 모두 따라오지 않는다. 쓰는 쪽은 자기가 쓰는 DB의 드라이버를 직접 넣는다.

## 의존성 제외

Maven은 의존성을 전이적으로 해석하므로, 원하지 않는 의존성이 클래스패스에 들어올 수 있다. 오래된 jar에 보안 문제가 있거나, 쓰는 Java 버전과 맞지 않을 수 있다. 제외는 POM의 특정 의존성에 두고, 특정 groupId와 artifactId를 가리킨다. 빌드하면 그 제외를 선언한 의존성 경로로는 그 아티팩트가 클래스패스에 들어가지 않는다.

문제가 되는 jar를 끌어오는 `<dependency>` 안에 `<exclusions>`를 넣는다.

```xml
<dependency>
  <groupId>sample.ProjectA</groupId>
  <artifactId>Project-A</artifactId>
  <version>1.0</version>
  <scope>compile</scope>
  <exclusions>
    <exclusion>
      <groupId>sample.ProjectB</groupId>
      <artifactId>Project-B</artifactId>
    </exclusion>
  </exclusions>
</dependency>
```

### 언제 쓰는가

제외는 최후의 수단이다. 가이드의 예는 다음과 같다.

```
Project-A
   -> Project-B
        -> Project-D
              -> Project-E
              -> Project-F
   -> Project C
```

기본이면 A의 클래스패스에는 B, C, D, E, F가 들어간다. D와 그 의존성을 빼고 싶다면, B의 개발자가 D를 optional로 표시할 수도 있었다. 그렇게 하지 않았다면 A의 POM에서 B 의존성에 D 제외를 선언한다.

```xml
<dependency>
  <groupId>sample.ProjectB</groupId>
  <artifactId>Project-B</artifactId>
  <version>1.0-SNAPSHOT</version>
  <exclusions>
    <exclusion>
      <groupId>sample.ProjectD</groupId>
      <artifactId>Project-D</artifactId>
    </exclusion>
  </exclusions>
</dependency>
```

A를 저장소에 배포하고 Project-X가 A를 일반 의존하면, D는 여전히 빠진다. A가 실행에 D가 필요 없다고 선언했기 때문이다.

다른 프로젝트 Y가 B에 의존하고 D의 기능이 필요하면, Y는 D를 제외하지 않는다. 그래서 D를 전역으로 빼면 안 된다. 제외는 선언한 지점 아래의 의존성 그래프 전체에 적용된다. E를 빼고 싶으면 B 의존성의 제외 대상을 E로 바꾼다. 제외를 D 쪽으로 옮기지 않는다. D의 POM을 고칠 수 있으면 선택 의존성을 쓰거나 D를 여러 하위 프로젝트로 나눈다.

### 왜 의존성마다 제외하는가

의존성 그래프를 예측 가능하게 하고, 상속 때문에 빼면 안 되는 의존성이 빠지지 않게 하기 위해서다. 제외를 넣어야 하면, 원하지 않는 전이 의존성을 어떤 직접 의존성이 끌어오는지 확실해야 한다.

어떤 의존성이 경로와 관계없이 클래스패스에 전혀 없어야 하면, Enforcer의 banned dependencies 규칙으로 빌드를 실패시킬 수 있다. 실패하면 Enforcer가 찾은 각 경로에 제외를 넣는다.

## 이 노트에서 펼치지 않은 공식 페이지

- Maven Enforcer Plugin의 banned dependencies 규칙 파라미터.
- 모델 레퍼런스의 exclusion 필드 표. 와일드카드 제외 문법은 이 입문 페이지에 없다.
