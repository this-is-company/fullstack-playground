# Maven으로 Commons 컴포넌트 추가하기

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/
- https://commons.apache.org/proper/commons-lang/
- https://commons.apache.org/proper/commons-lang/dependency-info.html
- https://commons.apache.org/proper/commons-io/dependency-info.html
- https://commons.apache.org/proper/commons-collections/dependency-info.html
- https://commons.apache.org/proper/commons-codec/dependency-info.html
- https://commons.apache.org/proper/commons-logging/dependency-info.html

## 무엇을 추가하는가

Commons 홈은 각 컴포넌트가 독립적으로 릴리스된다고 한다. Maven 프로젝트에서는 Commons 전체를 한 번에 넣지 않고, 필요한 컴포넌트의 의존성만 `pom.xml`에 적는다. Lang 홈은 최신 릴리스를 Maven 같은 빌드 도구로 가져오려면 해당 컴포넌트의 dependency management 페이지를 보라고 안내한다.

좌표의 `groupId`는 컴포넌트마다 다르다. 새 컴포넌트는 `org.apache.commons`를 쓰는 경우가 많고, IO·Codec·CLI·Logging·Net·DbUtils·Validator처럼 오래된 좌표를 유지하는 컴포넌트도 있다. 버전은 Commons 홈 표와 컴포넌트 사이트의 Maven Coordinates 페이지에서 확인한다.

## Lang을 예로 한 의존성

Lang 3.22.0의 공식 Maven Coordinates 페이지가 보여 주는 의존성은 다음과 같다.

```xml
<dependency>
  <groupId>org.apache.commons</groupId>
  <artifactId>commons-lang3</artifactId>
  <version>3.22.0</version>
</dependency>
```

같은 페이지는 Gradle이면 `implementation 'org.apache.commons:commons-lang3:3.22.0'`라고 적는다. Lang 3은 패키지 `org.apache.commons.lang3`를 쓰므로, 코드에서는 그 패키지의 클래스를 import한다.

## 다른 컴포넌트의 좌표 예

확인 시점 각 컴포넌트 공식 dependency-info 페이지가 보여 준 릴리스 좌표다. 사이트 페이지가 SNAPSHOT을 보여 준 경우에는 Commons 홈 표의 릴리스 버전을 적는다.

| 컴포넌트 | groupId | artifactId | 버전 |
| --- | --- | --- | --- |
| Lang | `org.apache.commons` | `commons-lang3` | 3.22.0 |
| IO | `commons-io` | `commons-io` | 2.22.0 |
| Collections | `org.apache.commons` | `commons-collections4` | 4.6.0 |
| Codec | `commons-codec` | `commons-codec` | 1.23.0 |
| Logging | `commons-logging` | `commons-logging` | 1.4.0 |
| CLI | `commons-cli` | `commons-cli` | 1.11.0 |
| Text | `org.apache.commons` | `commons-text` | 1.15.0 |
| CSV | `org.apache.commons` | `commons-csv` | 1.14.1 |
| Compress | `org.apache.commons` | `commons-compress` | 1.28.0 |
| Configuration | `org.apache.commons` | `commons-configuration2` | 2.15.1 |
| Pool | `org.apache.commons` | `commons-pool2` | 2.13.1 |
| DBCP | `org.apache.commons` | `commons-dbcp2` | 2.14.0 |
| DbUtils | `commons-dbutils` | `commons-dbutils` | 1.8.1 |
| Exec | `org.apache.commons` | `commons-exec` | 1.6.0 |
| Net | `commons-net` | `commons-net` | 3.13.0 |
| Validator | `commons-validator` | `commons-validator` | 1.11.0 |
| BeanUtils 2.X | `org.apache.commons` | `commons-beanutils2` | 2.0.0-M2 |
| Crypto | `org.apache.commons` | `commons-crypto` | 1.2.0 |
| Daemon | `commons-daemon` | `commons-daemon` | 1.6.1 |
| JCS | `org.apache.commons` | `commons-jcs3` | 3.2.1 |
| JEXL | `org.apache.commons` | `commons-jexl3` | 3.7.1 |
| JXPath | `commons-jxpath` | `commons-jxpath` | 1.4.0 |
| Imaging | `org.apache.commons` | `commons-imaging` | 1.0.0-alpha6 |
| BCEL | `org.apache.bcel` | `bcel` | 6.14.1 |

모듈로 나뉜 라이브러리는 부모 POM이나 BOM만으로는 실행 코드가 들어오지 않을 수 있다. Numbers, RNG, Statistics는 BOM으로 모듈 버전을 맞추라고 안내하고, Geometry·Email·FileUpload2·RDF·Weaver도 필요한 모듈 artifact를 고른다. 자세한 좌표는 각 컴포넌트 노트에 있다.

## 버전을 고를 때

- Commons 홈 표의 Release Version과 컴포넌트 사이트의 게시 버전이 다를 수 있다. 확인일에는 CSV, Text, Math, RDF, VFS의 dependency-info가 SNAPSHOT을 보여 주었고, Secure XML은 홈 표가 1.7, 컴포넌트 사이트와 Javadoc이 1.1.1이었다.
- Configuration 홈은 새 프로젝트에 2.x를 쓰라고 하고, 1.x 코드베이스는 더 이상 업데이트를 받지 않는다고 한다.
- BeanUtils 2.0.x는 1.x와 바이너리 호환이 아니고 패키지가 `org.apache.commons.beanutils2`로 바뀐다.
- Collections 4는 패키지가 `org.apache.commons.collections4`다.
- Lang 3은 `org.apache.commons.lang3`이므로 Lang 2와 같이 쓸 수 있다.

추가한 뒤에는 컴포넌트 노트의 공식 예제를 따라 클래스를 사용한다. Maven POM 문법 자체는 [../maven/](../maven/)을 본다.
