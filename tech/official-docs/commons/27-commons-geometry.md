# Commons Geometry

확인일: 2027-01-02

공식 출처:

- https://commons.apache.org/proper/commons-geometry/
- https://commons.apache.org/proper/commons-geometry/userguide/index.html
- https://commons.apache.org/proper/commons-geometry/dependency-info.html

## 무엇을 위한 라이브러리인가

[Commons Geometry](https://commons.apache.org/proper/commons-geometry/)는 기하 처리용 Java 라이브러리다. 목표는 수학적으로 맞고, 수치적으로 정확하며, 쓰기 쉽고, 성능이 나는 기하 타입과 유틸리티다.

홈이 드는 기능은 다음과 같다.

- 1, 2, 3차원 유클리드 공간
- 1, 2차원 구면 공간
- 크기가 무한한 기하 요소
- 영역의 불리언 연산. 합집합, 교집합, 차집합, xor
- STL과 OBJ 같은 흔한 기하 데이터 형식 읽기와 쓰기
- 외부 의존은 Commons Numbers 하나

확인 시점 릴리스는 1.0이다. dependency-info의 첫 좌표는 parent `commons-geometry-parent:1.0`이었다. 코드는 필요한 모듈을 넣는다. 유클리드 예는 `commons-geometry-euclidean` 쪽 클래스를 쓰고, OBJ 쓰기는 `commons-geometry-io-euclidean` 쪽이다.

사용자 가이드는 코드가 Commons Math의 geometry 패키지에서 분리되었고, 핵심 인터페이스가 크게 바뀌었다고 한다. 모듈은 core, euclidean, spherical, io-core, io-euclidean이다.

## 부동소수점 비교

가이드는 모든 부동소수점을 `double`로 다루고, 비교는 Commons Numbers의 `Precision.DoubleEquivalence`에 맡긴다.

```java
Precision.DoubleEquivalence precision = Precision.doubleEquivalenceOfEpsilon(1e-3);
precision.eq(1.0009, 1.0);
precision.compare(1.002, 1.0);
```

`equals()`는 엄격한 동등이고, `eq()`는 정밀도 문맥으로 근사 동등을 본다. 계산 오차가 있을 때는 `eq()`를 쓰라고 가이드가 적는다.

## 홈의 API 예

홈은 정육면체에서 구의 근사를 빼고, 결과를 OBJ로 쓰는 짧은 API 예를 보여 준다.

```java
Precision.DoubleEquivalence precision = Precision.doubleEquivalenceOfEpsilon(1e-6);

RegionBSPTree3D tree = Parallelepiped.unitCube(precision).toTree();

Sphere sphere = Sphere.from(Vector3D.ZERO, 0.65, precision);

tree.difference(sphere.toTree(3));

double size = tree.getSize();
Vector3D centroid = tree.getCentroid();

TriangleMesh mesh = tree.toTriangleMesh(precision);

IO3D.write(mesh, Paths.get("target/cube-minus-sphere.obj"));
```

`Parallelepiped.unitCube`는 단위 정육면체의 BSP 트리를 만들고, `Sphere.from`은 원점 중심의 구를 만든다. `sphere.toTree(3)`은 면 512개로 구를 근사한 트리다. `difference`는 정육면체 트리를 제자리에서 수정한다. 가이드의 개념, 인터페이스, 유클리드, 구면, BSP 트리 절은 [사용자 가이드](https://commons.apache.org/proper/commons-geometry/userguide/index.html)를 본다.
