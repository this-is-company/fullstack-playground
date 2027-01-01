# Apache Commons 프로젝트

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/
- https://commons.apache.org/components.html
- https://commons.apache.org/sandbox/
- https://commons.apache.org/dormant/
- https://commons.apache.org/charter.html

## Commons가 하는 일

[Apache Commons](https://commons.apache.org/)는 재사용 가능한 Java 컴포넌트의 모든 면을 다루는 Apache 프로젝트다. 여러 독립 패키지로 이루어져 있고, 릴리스도 컴포넌트마다 따로 나온다. 어떤 컴포넌트의 어떤 릴리스는 미러로만 받을 수 있고, 오래된 릴리스는 미러에 없을 수도 있다고 홈이 적는다.

Proper 컴포넌트는 다른 라이브러리 의존을 최소화해 배포하기 쉽게 하고, 인터페이스를 가능한 한 안정적으로 유지하려 한다. 그래서 다른 Apache 프로젝트와 사용자가 이후 변경을 걱정하지 않고 쓸 수 있게 한다는 것이 목표다.

Commons 소스 저장소는 모든 ASF 커미터가 쓸 수 있다. Commons는 Commit-Then-Review 커뮤니티이며, 커밋 전에 개발 메일링 리스트에 의도를 알리는 것을 예의로 본다. 패치는 버그트래커의 SVN diff나 GitHub 미러의 pull request로 받는다.

## 세 부분

프로젝트는 세 부분으로 나뉜다.

- Commons Proper: 재사용 가능한 Java 컴포넌트 저장소
- Commons Sandbox: Java 컴포넌트 개발 작업 공간
- Commons Dormant: 현재 비활성인 컴포넌트 저장소

더 자세한 목표는 [charter](https://commons.apache.org/charter.html)에 있다고 홈이 안내한다.

## Commons Proper

Proper의 주된 목표는 재사용 가능한 Java 컴포넌트를 만들고 유지하는 것이다. Apache 커뮤니티의 개발자가 함께 만들고, Apache 프로젝트와 사용자가 공유한다.

확인 시점 홈 표에는 BCEL, BeanUtils, BSF, CLI, Codec, Collections, Compress, Configuration, Crypto, CSV, Daemon, DBCP, DbUtils, Digester, Email, Exec, FileUpload, Geometry, Imaging, IO, JCI, JCS, Jelly, JEXL, JXPath, Lang, Logging, Math, Net, Numbers, Pool, RDF, RNG, Secure XML, SCXML, Statistics, Text, Validator, VFS, Weaver가 올라 있다. BeanUtils는 1.X와 2.X, FileUpload는 1.x와 FileUpload2가 따로 표시된다. 각 컴포넌트의 역할과 사용법은 이 폴더의 개별 노트에 있다.

[components.html](https://commons.apache.org/components.html)은 현재 받을 수 있는 Proper 컴포넌트를 소개하고, 예전에 Commons에 있다가 다른 곳으로 옮긴 항목도 적는다.

- Cactus: 서블릿, EJB, 태그 라이브러리, 필터 같은 서버 쪽 Java 코드를 단위 테스트하는 프레임워크
- HiveMind: 서비스와 설정을 다루는 마이크로커널
- HttpClient 3.x: HTTP 클라이언트 쪽 프레임워크. 홈은 https://hc.apache.org/ 와 HttpClient 3.x 문서를 가리킨다
- Naming: 공통 JNDI 코드와 JNDI 제공자

## Commons Sandbox

Sandbox는 모든 Apache 커미터에게 열린 Subversion 작업 공간이다. Proper로 갈 프로젝트를 준비하는 곳이다. 사용자는 Sandbox 컴포넌트를 실험해 볼 수 있지만, 샌드박스 컴포넌트는 반드시 유지보수된다고 가정하면 안 되며, 현재 상태 그대로 유지된다고 기대해서도 안 된다.

확인 시점 Sandbox 목록은 다음과 같다.

| 이름 | 사이트가 적는 설명 |
| --- | --- |
| BeanUtils2 | Commons BeanUtils의 재설계 |
| ClassScan | 클래스를 로드하지 않고 인터페이스, 메서드, 필드, 애노테이션을 찾음 |
| CLI2 | Commons CLI의 재설계 |
| Convert | 한 타입의 객체를 다른 타입으로 바꾸는 라이브러리 |
| Finder | UNIX find 명령에서 영감을 받은 Java 라이브러리 |
| Flatfile | 평면 데이터 구조를 다루는 라이브러리 |
| Graph | 범용 그래프 API와 알고리즘 |
| I18n | 제목, 본문, 요약, 상세처럼 함께 속하는 지역화 메시지 묶음 |
| Id | 식별자 생성 |
| Inject | JSR 330 의존성 주입 구현 |
| Javaflow | 애플리케이션 상태를 붙잡는 continuation 구현 |
| JNet | java.net API로 URL 스트림 핸들러를 동적으로 등록 |
| Monitoring | 단순하고 확장 가능한 Java 모니터링 |
| Nabla | Java 함수의 도함수를 만드는 자동 미분 |
| OpenPGP | OpenPGP로 데이터에 서명하고 검증하는 인터페이스 |
| Performance | Commons DBCP와 Pool용 구현이 있는 마이크로벤치마크 틀 |
| Pipeline | 작업 큐를 중심으로 데이터를 병렬로 순차 처리하는 파이프라인 |

Sandbox 컴포넌트는 Proper 승격 계획과 작업하는 커미터가 있으면 active, 최근 개발이 적고 승격을 맡을 사람이 없으면 dormant, 오랜 기간 개발이 없으면 inactive로 본다.

## Commons Dormant

Dormant는 최근 개발 활동이 적고, Proper 승격을 맡을 커미터가 나타나지 않은 컴포넌트의 Subversion 저장소다. 쓰려면 직접 빌드해야 하고, 가까운 시일 안에 릴리스되지 않는다고 보는 편이 낫다.

확인 시점 Dormant 목록은 Attributes, Betwixt, Cache, Chain, Clazz, Contract, Convert, Discovery, EL, Events, Feedparser, Functor, JJar, Launcher, Latka, Mapper, Messenger, Modeler, OGNL, Primitives, Proxy, Resources, Scaffold, ThreadPool, Transaction, Workflow, XMLIO다.

Dormant 컴포넌트는 한 명 이상의 커미터가 개발을 다시 맡고 Proper 승격을 향해 일하면 Sandbox로 되살릴 수 있다. 되살리기 전에는 Commons 개발자 메일링 리스트에서 VOTE가 있어야 한다.

## 문서가 있는 곳

릴리스와 다운로드는 각 컴포넌트 사이트에서 확인한다. Proper 컴포넌트는 개별 Git 저장소로 유지되며, GitHub 미러와 Git 클라이언트로 볼 수 있다. Sandbox와 Dormant 소스는 SVN에서 볼 수 있다.

논의는 Commons 메일링 리스트에서 한다. 리스트는 모든 컴포넌트가 함께 쓰므로, 메일 제목 앞에 `[lang]`처럼 컴포넌트 이름을 붙이라고 각 사이트가 안내한다.
