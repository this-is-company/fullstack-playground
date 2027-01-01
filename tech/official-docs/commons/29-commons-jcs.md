# Commons JCS

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-jcs/
- https://commons.apache.org/proper/commons-jcs/getting_started/intro.html
- https://commons.apache.org/proper/commons-jcs/dependency-info.html

## 무엇을 위한 라이브러리인가

[JCS](https://commons.apache.org/proper/commons-jcs/)는 Java로 작성한 분산 캐시 시스템이다. 동적인 성격이 다른 캐시 데이터를 관리해 애플리케이션을 빠르게 하는 것이 목적이다. 읽기가 많고 쓰기가 적은 애플리케이션에 가장 유용하다. 캐시가 잘 되면 지연이 크게 줄고, 병목이 데이터베이스에서 멀어진다.

메모리 캐시를 넘어 메모리 관리, 디스크 오버플로와 조각 모음, 스레드 풀 제어, 요소 그룹, 최소 의존, 중첩 범주 삭제, 유휴 시간과 최대 수명에 따른 만료, 확장 가능한 프레임워크, 실행 중 설정, 영역별 데이터 분리, 원격 동기화, 원격 저장소 복구, non-blocking zombie 패턴, HTTP·TCP·UDP 측면 배포, UDP로 다른 캐시 발견, 요소 이벤트, 원격 서버 체인과 장애 조치, 사용자 정의 로깅과 이벤트 큐와 직렬화, 키 패턴 검색, 여러 키의 효율적 조회를 제공한다.

JCS 3.x는 JDK 1.8 이상에서 동작하고 필수 외부 의존이 없다. 2.x는 JDK 1.6 이상이고 Commons Logging에만 의존한다. 확인 시점 릴리스는 3.2.1이다.

JCS의 바탕은 Composite Cache다. 캐시 영역의 플러그인 가능한 제어기다.

## Maven

```xml
<dependency>
  <groupId>org.apache.commons</groupId>
  <artifactId>commons-jcs3</artifactId>
  <version>3.2.1</version>
</dependency>
```

## 시작하기

시작 가이드는 핵심 개념, 다운로드, 의존성, 설정, 프로그래밍의 다섯 단계를 안내한다.

JCS는 객체 캐시다. 객체를 요소로 넣고 키로 찾는다. hashtable과 비슷하다. 이름으로 찾는 맵의 모음으로 볼 수 있고, 각 맵이 영역이다. 영역마다 따로 설정한다. 예를 들어 잘 바뀌지 않는 City 영역과 더 자주 바뀌는 Product 영역을 두고, Product 영역의 만료를 더 짧게 둘 수 있다.

보조 기능은 영역이 선택적으로 쓰는 플러그인이다. 핵심 보조 기능은 Indexed Disk Cache, TCP Lateral Cache, Remote Cache Server다. 디스크 캐시는 메모리 한도에 이르면 항목을 디스크로 내린다.

2.0부터 핵심은 LRU 메모리 캐시, 인덱스 디스크 캐시, TCP lateral, RMI 원격 서버이며 Commons Logging만 필요하다. 1.2.7.0부터 1.3까지는 concurrent와 commons-logging이 필요했고, 1.2.6.9 이하는 commons-collections와 commons-lang도 필요했다. 프로젝트 정보의 다른 의존성은 선택 플러그인용이다.

설정 파일은 `cache.ccf`다. 설정은 default, regions, auxiliaries의 세 부분이다. 보조 기능을 log4j appender에, 영역을 category에 비유한다. JCS에서는 미리 정의한 영역이 default 영역의 보조 기능을 상속하지 않는다.

프로그래밍 예:

```java
import org.apache.commons.jcs3.JCS;
import org.apache.commons.jcs3.access.CacheAccess;
import org.apache.commons.jcs3.access.exception.CacheException;

CacheAccess<String, City> cache = JCS.getInstance("default");
cache.put(city.name, city);
City cached = cache.get(cityKey);
```

영역 이름은 `JCS.getInstance`에 넘긴다. 넣기와 꺼내기는 `CacheAccess`의 `put`과 `get`이다. 설정 파일 전체 예는 시작 가이드에 있다.
