# 가상 스레드와 모듈

확인일: 2027-01-02

공식 출처:

- https://dev.java/learn/api/virtual-threads/
- https://dev.java/learn/organizing/
- https://dev.java/learn/organizing/modules/
- https://dev.java/learn/organizing/modules/intro/
- https://dev.java/learn/organizing/jlink/
- https://openjdk.org/projects/jigsaw/
- https://docs.oracle.com/en/java/javase/27/docs/api/java.base/module-summary.html
- https://www.oracle.com/java/technologies/javase/27-relnote-issues.html

## 가상 스레드

[가상 스레드](https://dev.java/learn/api/virtual-threads/)는 Java가 처음부터 동시 실행을 언어와 라이브러리에서 다뤘다고 한다. Java 1.2부터 각 Java 스레드는 운영체제의 플랫폼 스레드 위에서 실행된다. 플랫폼 스레드는 시작하는 데 비용이 들고 메모리를 꽤 쓴다. 서버는 요청마다 플랫폼 스레드를 두기 어렵고, 요청은 데이터베이스나 다른 서비스를 기다리며 막히는 시간이 길다.

막히지 않는 API는 결과가 오면 부를 메서드를 미리 넘긴다. 콜백이 겹치면 코드가 따라가기 어려워진다. JEP 425가 Java 19에서 가상 스레드를 소개했고, 여러 가상 스레드가 하나의 플랫폼 스레드 위에서 실행된다. 학습자는 요청마다 스레드를 두는 단순한 코드를 유지하면서, 대기 중에 플랫폼 스레드를 붙잡지 않는 모델을 목표로 읽으면 된다. 만드는 방법, 실행기, 고정(pinning)과 주의점은 같은 튜토리얼의 나머지를 연다.

JDK 27 릴리스 노트의 주요 기능에는 구조적 동시성이 일곱 번째 미리보기로 올라 있다. 여러 스레드의 관련 작업을 하나의 작업 단위로 다뤄 오류 처리와 취소를 단순하게 한다고 한다. 미리보기 API이므로 기본 학습 코드에는 넣지 않고, 명세와 JEP를 확인할 때 연다.

`java.util.concurrent`는 플랫폼 스레드 기반의 실행기, 잠금, 동시 컬렉션을 제공한다. 가상 스레드를 쓰기 전에도 공유 데이터를 여러 스레드가 고칠 때의 규칙을 이 패키지에서 본다.

## 모듈이 하는 일

[모듈 소개](https://dev.java/learn/organizing/modules/intro/)는 Java API가 메서드, 클래스, 패키지, 그리고 가장 바깥의 모듈로 짜인다고 한다. 모듈에는 다음이 붙는다.

- 이름
- 다른 모듈에 대한 의존성 목록
- 공개 API. 나머지는 모듈 내부이며 접근할 수 없다
- 쓰거나 제공하는 서비스 목록

자기 프로젝트도 모듈로 만들 수 있다. 튜토리얼은 모듈로 배포하면 신뢰성과 유지보수가 좋아지고, 내부 API의 우연한 사용을 막고, 필요한 JDK 코드만 담은 런타임 이미지를 만들기 쉽다고 한다. 애플리케이션을 이미지에 넣어 독립 실행형으로 만들 수도 있다.

모듈 선언은 `module-info.java`에 둔다. `requires`는 의존성, `exports`는 다른 모듈에 공개할 패키지다. 학습 구역의 나머지 글은 열린 모듈과 반영 접근, `requires static`, `requires transitive`, 한정 공개, 서비스, 이름 없는 모듈, 자동 모듈, 명령줄 빌드, JDK 내부의 강한 캡슐화, `--add-exports`와 `--add-opens`, `--add-modules`와 `--add-reads`를 다룬다.

작은 학습 프로그램은 클래스패스와 이름 없는 모듈로 충분하다. 소스 파일 모드의 `java` 실행도 이름 없는 모듈에서 돈다고 [`java` 명세](https://docs.oracle.com/en/java/javase/27/docs/specs/man/java.html)가 적는다. 라이브러리를 모듈로 배포하거나 `jlink`로 런타임을 줄일 때 모듈 선언이 필요해진다.

JDK 문서 홈의 Modular JDK 항목은 [Project Jigsaw](https://openjdk.org/projects/jigsaw/)로 연결된다. 그 프로젝트 페이지는 모듈 시스템의 설계 배경을 다루며, 사용 절차는 위의 학습 글과 API의 `java.lang.module`에서 본다. 프로젝트 본문 전체는 펼치지 않았다.

JDK 25에서 모듈 import 선언이 확정되었다. `import module`로 모듈이 내보내는 패키지를 한꺼번에 가져올 수 있다. 현재 상태는 [언어 업데이트](https://docs.oracle.com/en/java/javase/27/language/java-language-changes-release.html)에서 확인한다.

## jlink

[jlink 학습](https://dev.java/learn/organizing/jlink/)은 모듈과 그 의존성으로 런타임 이미지와 애플리케이션 이미지를 만드는 방법을 다룬다. `jlink`는 필요한 모듈만 골라 작은 실행 환경을 만든다. 설치형 패키지가 필요하면 그 이미지 또는 애플리케이션을 [jpackage](04-jshell-and-tools.md)로 감싼다. `jpackage`는 패키징 과정에서 `jlink`로 런타임을 만든다고 패키징 개요가 적는다.

## 학습 순서

1. 클래스패스로 여러 클래스를 실행해 본다.
2. 패키지와 디렉터리를 맞춘다.
3. 모듈 소개에서 `requires`와 `exports`를 읽는다.
4. 필요할 때 jlink와 jpackage로 배포 이미지를 만든다.

가상 스레드는 서버처럼 대기가 많은 코드를 읽을 때 보고, 첫 프로그램 단계에서는 `main`과 기본 API에 집중해도 된다.
