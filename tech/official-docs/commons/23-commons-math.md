# Commons Math

확인일: 2027-01-02

공식 출처:

- https://commons.apache.org/proper/commons-math/
- https://commons.apache.org/proper/commons-math/userguide/index.html
- https://commons.apache.org/proper/commons-math/userguide/overview.html
- https://commons.apache.org/proper/commons-math/userguide/stat.html
- https://commons.apache.org/proper/commons-math/userguide/linear.html
- https://commons.apache.org/proper/commons-math/userguide/analysis.html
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

확인 시점 Commons 홈 릴리스는 4.0-beta1이다. 컴포넌트 사이트 게시 버전과 dependency-info는 4.0-SNAPSHOT을 보여 주었고, 홈 Central 링크는 `org.apache.commons:commons-math4-core:4.0-beta1`이다. 확인일의 사용자 가이드 예는 여전히 가이드 페이지에 실린 클래스 이름을 쓴다. 4.x 모듈의 패키지 이름은 대상 버전의 Javadoc과 맞춘다.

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

사용자 가이드 목차에는 stat, random, linear, analysis, special, utilities, complex, distribution, fraction, transform, geometry, optimization, fitting, least squares, ode, genetics, filter, ml이 있다.

## 기술 통계

[통계 장](https://commons.apache.org/proper/commons-math/userguide/stat.html)은 값을 메모리에 두는 `DescriptiveStatistics`와, 값을 쌓지 않는 `SummaryStatistics`를 구분한다. 둘 다 스레드에 안전하지 않다. 중앙값과 백분위수는 값 저장이 필요하므로 `SummaryStatistics`에는 없다.

```java
DescriptiveStatistics stats = new DescriptiveStatistics();
for (int i = 0; i < inputArray.length; i++) {
    stats.addValue(inputArray[i]);
}
double mean = stats.getMean();
double std = stats.getStandardDeviation();
double median = stats.getPercentile(50);
```

```java
SummaryStatistics stats = new SummaryStatistics();
while (line != null) {
    line = in.readLine();
    stats.addValue(Double.parseDouble(line));
}
```

배열에서 바로 계산할 때는 `StatUtils`의 정적 메서드를 쓴다.

## 선형 대수

[선형 대수 장](https://commons.apache.org/proper/commons-math/userguide/linear.html)은 `RealMatrix`와 `RealVector`를 다룬다. 행렬을 만들고 곱한 뒤 LU 분해로 역행렬을 구하는 예:

```java
double[][] matrixData = { {1d,2d,3d}, {2d,5d,3d}};
RealMatrix m = MatrixUtils.createRealMatrix(matrixData);
double[][] matrixData2 = { {1d,2d}, {2d,5d}, {1d, 7d}};
RealMatrix n = new Array2DRowRealMatrix(matrixData2);
RealMatrix p = m.multiply(n);
RealMatrix pInverse = new LUDecomposition(p).getSolver().getInverse();
```

연립 방정식은 먼저 계수 행렬을 분해해 solver를 만든 뒤 `solve`한다.

```java
RealMatrix coefficients =
    new Array2DRowRealMatrix(new double[][] { { 2, 3, -2 }, { -1, 7, 6 }, { 4, -3, -5 } },
                       false);
DecompositionSolver solver = new LUDecomposition(coefficients).getSolver();
RealVector constants = new ArrayRealVector(new double[] { 1, -2, 1 }, false);
RealVector solution = solver.solve(constants);
```

`solution.getEntry(0)`, `getEntry(1)`, `getEntry(2)`가 각각 x, y, z다. LU는 정사각 행렬의 정확한 해에 쓰고, QR과 SVD는 최소제곱 해도 다룬다고 가이드가 적는다.

## 근 찾기

[수치 해석 장](https://commons.apache.org/proper/commons-math/userguide/analysis.html)은 단변수 함수의 근을 `UnivariateSolver`로 찾는다. 먼저 solver를 만들고, `solve`에 최대 평가 횟수, 함수, 구간을 넘긴다. 권장 최대 평가 횟수는 100이다. 수렴하지 않으면 `ConvergenceException`이 난다.

사용자 함수에서 계산이 실패하면 라이브러리가 아닌 사용자 unchecked 예외를 던지라고 가이드가 권한다. 근 찾기 알고리즘을 고르기 전에는 함수의 수치 성질을 확인하라고 한다.

Numbers, RNG, Statistics는 Math에서 갈라져 나온 별도 Proper 컴포넌트다. 새 코드에서 숫자 타입, 난수, 통계만 필요하면 그 컴포넌트 문서를 먼저 본다.
