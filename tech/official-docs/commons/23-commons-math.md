# Commons Math

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-math/
- https://commons.apache.org/proper/commons-math/userguide/index.html
- https://commons.apache.org/proper/commons-math/userguide/overview.html
- https://commons.apache.org/proper/commons-math/dependency-info.html
- https://commons.apache.org/

## 무엇을 위한 라이브러리인가

[Commons Math](https://commons.apache.org/proper/commons-math/)는 Java 언어나 Commons Lang에 없는, 가장 흔한 문제를 다루는 가볍고 자기완결적인 수학·통계 컴포넌트다.

홈이 적는 원칙은 다음과 같다.

- 실제 애플리케이션 사용 사례가 개발 우선순위를 정한다.
- 크고 복잡한 라이브러리보다 작고 넣기 쉬운 컴포넌트를 강조한다.
- 모든 알고리즘은 문서화되어 있고, 일반적으로 받아들여진 모범 사례를 따른다.
- 표준 알고리즘이 여럿이면 Strategy 패턴으로 여러 구현을 지원한다.
- 의존은 Commons 컴포넌트와 핵심 Java 플랫폼으로 제한한다.

확인 시점 Commons 홈 릴리스는 4.0-beta1이다. 컴포넌트 사이트 게시 버전과 dependency-info는 4.0-SNAPSHOT을 보여 주었고, 홈 Central 링크는 `org.apache.commons:commons-math4-core:4.0-beta1`이다.

## Maven

홈 표와 Central 링크 기준의 core 모듈:

```xml
<dependency>
  <groupId>org.apache.commons</groupId>
  <artifactId>commons-math4-core</artifactId>
  <version>4.0-beta1</version>
</dependency>
```

4.x는 모듈로 나뉘어 있을 수 있다. 필요한 모듈은 컴포넌트 사이트의 모듈 목록과 dependencies를 확인한다. 확인일에 dependency-info는 개발 버전을 보여 주었다.

## 사용자 가이드가 다루는 문제

사용자 가이드 overview는 다음 문제를 예로 든다. 목록은 라이브러리의 감을 주기 위한 예시이며, 전체 목록은 사용자 가이드에 있다.

- 숫자 목록의 평균, 분산, 요약 통계
- 선형 회귀로 데이터에 직선 맞추기
- 곡선 맞추기
- 점들을 지나는 부드러운 곡선, 즉 보간
- 최소제곱으로 측정값에 모수 모형 맞추기
- 실숫값 함수의 방정식, 즉 근 찾기
- 연립 일차 방정식
- 상미분 방정식
- 다차원 함수 최소화
- JDK보다 제약이 많은 난수. 분포나 범위
- 입력 파일의 데이터와 비슷한 표본이나 데이터셋
- 통계적 유의성 검정
- 팩토리얼, 이항 계수, 감마·베타 같은 특수 함수

사용자 가이드 목차에는 stat, random, linear, analysis, special, utilities, complex, distribution, fraction, transform, geometry, optimization, fitting, least squares, ode, genetics, filter, ml이 있다. 각 장의 클래스와 예는 해당 가이드 페이지를 본다.

Numbers, RNG, Statistics는 Math에서 갈라져 나온 별도 Proper 컴포넌트다. 새 코드에서 숫자 타입, 난수, 통계만 필요하면 그 컴포넌트 문서를 먼저 본다.
