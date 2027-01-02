# Apache Commons 학습 노트

확인일: 2027-01-02

이 폴더는 Apache Commons만 다룬다. Maven 일반 설명은 [../maven/](../maven/)에, Apache 위키와 재단 사이트는 [../apache-wiki/](../apache-wiki/)에 있다.

Commons 전체의 단일 사용 매뉴얼은 없다. 문서는 컴포넌트 사이트에 나뉘어 있다. 이 폴더는 [https://commons.apache.org/](https://commons.apache.org/)와 각 컴포넌트 공식 사이트를 기준으로, 라이브러리가 하는 일과 공식 문서에 나온 사용법을 정리한다.

주간 변경 확인 때 다시 읽을 공식 주소:

- https://commons.apache.org/
- https://commons.apache.org/components.html
- https://commons.apache.org/sandbox/
- https://commons.apache.org/dormant/
- 아래 표의 각 컴포넌트 사이트

## 파일

| 파일 | 내용 |
| --- | --- |
| [01-project.md](01-project.md) | Commons가 무엇인지, Proper / Sandbox / Dormant |
| [02-maven.md](02-maven.md) | Maven으로 컴포넌트를 추가하는 방법 |
| [03-commons-lang.md](03-commons-lang.md) | Commons Lang. 이전 노트의 예시 라이브러리를 더 자세히 푼다 |
| [04-commons-io.md](04-commons-io.md) | IO |
| [05-commons-collections.md](05-commons-collections.md) | Collections |
| [06-commons-codec.md](06-commons-codec.md) | Codec |
| [07-commons-cli.md](07-commons-cli.md) | CLI |
| [08-commons-text.md](08-commons-text.md) | Text |
| [09-commons-csv.md](09-commons-csv.md) | CSV |
| [10-commons-beanutils.md](10-commons-beanutils.md) | BeanUtils 1.X와 2.X |
| [11-commons-logging.md](11-commons-logging.md) | Logging |
| [12-commons-configuration.md](12-commons-configuration.md) | Configuration |
| [13-commons-compress.md](13-commons-compress.md) | Compress |
| [14-commons-pool.md](14-commons-pool.md) | Pool |
| [15-commons-dbcp.md](15-commons-dbcp.md) | DBCP |
| [16-commons-dbutils.md](16-commons-dbutils.md) | DbUtils |
| [17-commons-fileupload.md](17-commons-fileupload.md) | FileUpload와 FileUpload2 |
| [18-commons-email.md](18-commons-email.md) | Email |
| [19-commons-exec.md](19-commons-exec.md) | Exec |
| [20-commons-net.md](20-commons-net.md) | Net |
| [21-commons-vfs.md](21-commons-vfs.md) | VFS |
| [22-commons-validator.md](22-commons-validator.md) | Validator |
| [23-commons-math.md](23-commons-math.md) | Math |
| [24-commons-numbers.md](24-commons-numbers.md) | Numbers |
| [25-commons-rng.md](25-commons-rng.md) | RNG |
| [26-commons-statistics.md](26-commons-statistics.md) | Statistics |
| [27-commons-geometry.md](27-commons-geometry.md) | Geometry |
| [28-commons-imaging.md](28-commons-imaging.md) | Imaging |
| [29-commons-jcs.md](29-commons-jcs.md) | JCS |
| [30-commons-jexl.md](30-commons-jexl.md) | JEXL |
| [31-commons-jxpath.md](31-commons-jxpath.md) | JXPath |
| [32-commons-bcel.md](32-commons-bcel.md) | BCEL |
| [33-commons-crypto.md](33-commons-crypto.md) | Crypto |
| [34-commons-daemon.md](34-commons-daemon.md) | Daemon |
| [35-commons-secure-xml.md](35-commons-secure-xml.md) | Secure XML |
| [36-commons-weaver.md](36-commons-weaver.md) | Weaver |
| [37-commons-digester.md](37-commons-digester.md) | Digester |
| [38-commons-bsf.md](38-commons-bsf.md) | BSF |
| [39-commons-jci.md](39-commons-jci.md) | JCI |
| [40-commons-jelly.md](40-commons-jelly.md) | Jelly |
| [41-commons-rdf.md](41-commons-rdf.md) | RDF |
| [42-commons-scxml.md](42-commons-scxml.md) | SCXML |

## 확인 시점 Proper 릴리스

버전은 2027-01-02 Commons 홈 표의 Release Version이다. 2027-01-01에 확인한 표와 구성 요소와 릴리스가 같았다. 컴포넌트 사이트의 의존성 페이지가 개발 버전을 보여 주면 해당 노트에 적는다. Secure XML은 홈 표가 1.7이고, 컴포넌트 Javadoc과 dependency-info는 1.1.1이다.

| 컴포넌트 | 릴리스 | 노트 |
| --- | --- | --- |
| BCEL | 6.14.1 | [32-commons-bcel.md](32-commons-bcel.md) |
| BeanUtils 1.X | 1.11.0 | [10-commons-beanutils.md](10-commons-beanutils.md) |
| BeanUtils 2.X | 2.0.0-M2 | [10-commons-beanutils.md](10-commons-beanutils.md) |
| BSF | 3.1 | [38-commons-bsf.md](38-commons-bsf.md) |
| CLI | 1.11.0 | [07-commons-cli.md](07-commons-cli.md) |
| Codec | 1.23.0 | [06-commons-codec.md](06-commons-codec.md) |
| Collections | 4.6.0 | [05-commons-collections.md](05-commons-collections.md) |
| Compress | 1.28.0 | [13-commons-compress.md](13-commons-compress.md) |
| Configuration | 2.15.1 | [12-commons-configuration.md](12-commons-configuration.md) |
| Crypto | 1.2.0 | [33-commons-crypto.md](33-commons-crypto.md) |
| CSV | 1.14.1 | [09-commons-csv.md](09-commons-csv.md) |
| Daemon | 1.6.1 | [34-commons-daemon.md](34-commons-daemon.md) |
| DBCP | 2.14.0 | [15-commons-dbcp.md](15-commons-dbcp.md) |
| DbUtils | 1.8.1 | [16-commons-dbutils.md](16-commons-dbutils.md) |
| Digester | 3.2 | [37-commons-digester.md](37-commons-digester.md) |
| Email | 2.0.0-M1 | [18-commons-email.md](18-commons-email.md) |
| Exec | 1.6.0 | [19-commons-exec.md](19-commons-exec.md) |
| FileUpload | 1.6.0 | [17-commons-fileupload.md](17-commons-fileupload.md) |
| FileUpload2 | 2.0.0-M5 | [17-commons-fileupload.md](17-commons-fileupload.md) |
| Geometry | 1.0 | [27-commons-geometry.md](27-commons-geometry.md) |
| Imaging | 1.0.0-alpha6 | [28-commons-imaging.md](28-commons-imaging.md) |
| IO | 2.22.0 | [04-commons-io.md](04-commons-io.md) |
| JCI | 1.1 | [39-commons-jci.md](39-commons-jci.md) |
| JCS | 3.2.1 | [29-commons-jcs.md](29-commons-jcs.md) |
| Jelly | 1.0.1 | [40-commons-jelly.md](40-commons-jelly.md) |
| JEXL | 3.7.1 | [30-commons-jexl.md](30-commons-jexl.md) |
| JXPath | 1.4.0 | [31-commons-jxpath.md](31-commons-jxpath.md) |
| Lang | 3.22.0 | [03-commons-lang.md](03-commons-lang.md) |
| Logging | 1.4.0 | [11-commons-logging.md](11-commons-logging.md) |
| Math | 4.0-beta1 | [23-commons-math.md](23-commons-math.md) |
| Net | 3.13.0 | [20-commons-net.md](20-commons-net.md) |
| Numbers | 1.3 | [24-commons-numbers.md](24-commons-numbers.md) |
| Pool | 2.13.1 | [14-commons-pool.md](14-commons-pool.md) |
| RDF | 0.5.0 | [41-commons-rdf.md](41-commons-rdf.md) |
| RNG | 1.7 | [25-commons-rng.md](25-commons-rng.md) |
| Secure XML | 1.7 | [35-commons-secure-xml.md](35-commons-secure-xml.md) |
| SCXML | 0.9 | [42-commons-scxml.md](42-commons-scxml.md) |
| Statistics | 1.3 | [26-commons-statistics.md](26-commons-statistics.md) |
| Text | 1.15.0 | [08-commons-text.md](08-commons-text.md) |
| Validator | 1.11.0 | [22-commons-validator.md](22-commons-validator.md) |
| VFS | 2.10.0 | [21-commons-vfs.md](21-commons-vfs.md) |
| Weaver | 2.0 | [36-commons-weaver.md](36-commons-weaver.md) |

## 펼치지 않은 범위

각 컴포넌트의 Javadoc 전체, 변경 기록, 보안 보고, 빌드 방법은 펼치지 않았다. Sandbox와 Dormant는 목록과 상태 설명까지 적고, 개별 실험 컴포넌트의 사용법은 이 폴더에서 다루지 않는다. Commons에서 다른 Apache 프로젝트로 옮겨 간 Cactus, HiveMind, HttpClient 3.x, Naming은 [components.html](https://commons.apache.org/components.html)에 이름만 있다.

2027-01-02에 공식 문서를 다시 확인한 뒤, 링크만 있거나 핵심 사용이 빠져 있던 Proper 노트를 공식 예제로 보강했다. 다음 공식 페이지는 확인일에 열리지 않았거나, 사용 코드를 싣지 않았다.

- Codec `userguide.html`은 404다. 사용법은 클래스 Javadoc을 따른다.
- Imaging 컴포넌트 `apidocs/index.html`은 404다. 샘플 페이지는 클래스 이름만 나열한다. 호출은 그 페이지가 가리키는 공식 샘플 소스와, 사이트가 연결한 javadoc.io를 본다.
- SCXML 0.9 문서 입구는 Javadoc, 릴리스 노트, 소스를 가리킨다. 현재 게시 가이드의 코드는 `org.apache.commons.scxml2`다.
- BSF 매뉴얼과 FAQ는 `BSFManager` 사용 순서와 JSP 예만 있고, 완성된 Java 애플리케이션 예제는 없다.
- Exec 튜토리얼에는 스트림 처리와 환경 변수 절이 없다.

Numbers, Math, Geometry, RNG 사용자 가이드의 모든 하위 절과, Compress의 형식별 세부, Crypto의 `ByteBuffer` 예제 전체는 각 노트가 입구와 대표 예만 적고 나머지 절은 공식 페이지를 가리킨다.
