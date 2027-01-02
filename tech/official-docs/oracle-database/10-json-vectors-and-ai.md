# JSON, Duality, Vector Search

확인일: 2027-01-02

공식 출처:

- https://docs.oracle.com/en/database/oracle/oracle-database/26/adjsn/overview-json-oracle-ai-database.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/adjsn/toc.htm
- https://docs.oracle.com/en/database/oracle/oracle-database/26/jsnvu/overview-json-relational-duality-views.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/vecse/overview-ai-vector-search.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/vecse/sql-quick-start-using-float32-vector-generator.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/introduction-to-oracle-database.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/artificial-intelligence-oracle-database.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/nfcoa/intro_about.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/nfcoa/intro_feature_highlights.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/ai.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/

26ai What’s New는 이 릴리스를 다음 장기 지원 릴리스로 적고, 300개가 넘는 새 기능이 AI와 개발 생산성에 초점을 둔다고 한다. AI Vector Search는 문서·이미지·소리 등의 벡터를 만들고 저장하고 인덱싱해 유사도를 찾으면서, 기존 분석 기능을 함께 쓴다. 개발자 쪽으로는 JSON과 관계형 방식을 바꿔 가며 쓸 수 있게 하고, 마이크로서비스와 메시징, 샤딩의 RAFT, SQL과 PL/SQL 개선, SQL Firewall을 든다.

Concepts의 수렴형 데이터베이스 설명은 테이블, JSON, 공간, 벡터를 한 SQL로 결합하는 예를 든다. 이 노트는 그 가운데 학습자가 먼저 만나는 JSON과 벡터의 개요를 적는다.

## JSON을 데이터베이스에 두는 이유

Oracle AI Database는 JSON을 트랜잭션, 인덱싱, 선언적 질의, 뷰와 함께 다룬다. JSON 데이터 자체를 정의하는 스키마 없이 저장하고 질의할 수 있고, 선택적으로 JSON Schema로 검증할 수도 있다. 테이블과 열을 정하는 데이터베이스 스키마는 필요하지만, 그 스키마가 JSON 문서 안의 구조를 정하지는 않는다. 스키마 유연성이 개발의 이점인 경우가 많다고 가이드가 적는다.

NoSQL 저장소는 스키마 없는 데이터를 다루지만 관계형 데이터베이스의 일관성 모델을 제공하지 않는다. 그래서 NoSQL과 관계형을 함께 두고 애플리케이션이 무결성을 맞추는 우회가 생기곤 했다. 네이티브 JSON 지원은 그 우회를 줄인다. SQL로 JSON과 관계형 데이터를 조인할 수 있고, JSON을 관계형으로 투영할 수 있으며, 외부 테이블에 있는 JSON도 질의할 수 있다. OCI와 JDBC로도 다른 데이터와 같이 접근한다.

SQL 타입 `JSON`은 빠른 질의와 갱신을 위한 이진 형식 OSON을 쓴다. 표준 JSON 스칼라에 더해 `DATE`, `TIMESTAMP`, 벡터처럼 SQL 스칼라에 대응하는 타입을 더한다. `JSON` 타입은 초기화 파라미터 `compatible`이 20 이상일 때 쓸 수 있다. Oracle은 JSON 데이터에 `JSON` 타입을 쓰라고 권한다. `VARCHAR2`, `CLOB`, `BLOB`에 텍스트로 두는 방식은 레거시 데이터, `compatible`을 20 미만으로 둬야 하는 경우, 32 MB를 넘는 JSON, 법적 보관처럼 텍스트를 바꿔서는 안 되는 경우에 고려한다.

## 저장 방식을 고르는 기준

JSON Developer’s Guide는 쓰임에 따라 다음처럼 고르라고 한다.

- 관계형과 JSON을 함께 쓰는 하이브리드: 일반 테이블에 관계형 열과 `JSON` 열을 둔다.
- 문서 중심이고, 문서를 관계형 데이터와 맞추지 않음: JSON 컬렉션 테이블.
- 문서 중심이고 SQL과 데이터를 공유하며, 문서를 직접 갱신함: JSON-relational duality 뷰.
- 문서 중심이고 SQL과 공유하지만 문서를 직접 갱신하지 않음: JSON 컬렉션 뷰.

문서를 선호하는 애플리케이션은 SODA나 REST를 쓸 수도 있고, SQL을 쓸 수도 있다.

## JSON-Relational Duality

Duality는 같은 데이터를 두 관점으로 보여 준다. 문서 중심에서는 JSON 문서의 모음이고, 테이블 중심에서는 관계형 테이블의 모음이다. duality 뷰는 아래 테이블에 저장된 데이터를 JSON 문서 컬렉션으로 노출하는 매핑이다.

문서는 애플리케이션 객체를 계층으로 담기 쉽고 스키마가 유연하지만, 문서 사이 관계와 공유 값은 애플리케이션이 다뤄야 한다. 테이블은 관계를 명시하고 중복을 피하지만, 애플리케이션 객체로 옮기는 매핑이 필요하고 화면이 바뀌면 테이블을 다시 정의하게 될 수 있다. duality 뷰는 두 방식을 동시에 쓰게 한다. 읽을 때는 테이블에서 문서를 조립하고, 쓸 때는 문서를 나누어 해당 테이블에 저장한다.

부서 테이블과 그 위의 duality 뷰 예:

```sql
CREATE TABLE dept_tab
  (deptno     NUMBER(2,0),
   dname      VARCHAR2(14),
   code       NUMBER(13,0),
   state      VARCHAR2(15),
   country    VARCHAR2(15),
   CONSTRAINT pk_dept PRIMARY KEY (deptno));
```

```sql
CREATE JSON RELATIONAL DUALITY VIEW dept_dv AS
  SELECT JSON {'_id'      : d.deptno,
               'deptName' : d.dname,
               'location' : JSON {'zipcode' : d.code,
                                   'country' : d.country}}
    FROM dept_tab d WITH UPDATE INSERT DELETE;
```

결과 문서의 예:

```json
{
  "_id": 200,
  "deptName": "HR",
  "location": {
    "zipcode": 94065,
    "country": "USA"
  }
}
```

`_id`는 모든 duality 뷰에 자동으로 생기며 문서를 고유하게 식별한다. 이 예는 테이블의 `state` 열을 문서에 넣지 않는다. 같은 테이블 위에 서로 다른 JSON 계층의 duality 뷰를 여러 개 둘 수 있다. 문서 중심 애플리케이션은 MongoDB API, ORDS, SQL/JSON 함수로 같은 데이터에 접근할 수 있다.

## Vector Search

Oracle AI Vector Search는 키워드가 아니라 의미로 데이터를 질의한다. `VECTOR` 타입은 업무 데이터 옆에 임베딩을 저장한다. 이 타입과 관련 기능을 쓰려면 `COMPATIBLE`이 23.4.0 이상이어야 한다.

```sql
CREATE TABLE docs (doc_id INT, doc_text CLOB, doc_vector VECTOR);
```

임베딩은 단어, 문서, 오디오, 이미지의 의미를 다차원 공간의 점으로 나타낸다. 의미 검색은 질의 벡터에서 가까운 이웃을 찾는 일이 된다. 문서의 설명에서는 dog와 wolf의 거리가 dog와 kitten의 거리보다 짧다. 정확한 검색은 모든 벡터를 보고, 벡터 인덱스를 쓰는 근사 검색은 관련 군집으로 범위를 좁힌다.

임베딩은 보통 신경망, 특히 트랜스포머 모델이 만든다. 텍스트에는 sentence transformer, 이미지에는 ResNet 같은 모델을 예로 든다. 모델마다 차원 수가 다르다. 가이드가 드는 예는 Cohere `embed-english-v3.0`이 1024차원, OpenAI `text-embedding-3-large`가 3072차원, Hugging Face `all-MiniLM-L6-v2`가 384차원이다.

임베딩은 데이터베이스 밖에서 만들 수도 있고, ONNX 모델을 데이터베이스에 가져와 안의 ONNX 런타임으로 SQL에서 만들 수도 있다. Vector Search 가이드에는 FLOAT32 생성기를 쓰는 SQL Quick Start가 있다. `VECTOR`는 분류, 이상 탐지, 회귀, 군집 같은 기계 학습 입력으로도 쓸 수 있으며, 가이드는 이 지원이 23.7부터라고 적는다.

Concepts의 AI 장은 거리 척도, HNSW 인덱스, IVF 인덱스, 유사도 검색 방법을 이어서 설명한다.

## 26ai에서 함께 보는 개발 기능

What’s New 하이라이트 가운데 이 폴더의 다른 노트와 이어지는 항목은 다음과 같다.

- Operational Property Graphs in SQL: 운영 데이터에 대한 실시간 그래프 분석.
- 마이크로서비스: 서비스 사이 트랜잭션을 쉽게 하는 기능.
- Lock-Free Reservations: 행 전체를 잠그지 않고 열 값의 일부를 예약.
- Kafka APIs for TxEventQ: Kafka 애플리케이션이 데이터베이스의 트랜잭션 이벤트 큐를 쓰게 함.
- JavaScript Stored Procedures: 데이터베이스 안에 JavaScript 저장 프로시저.
- Data Use Case Domains: [06-schema-objects.md](06-schema-objects.md).
- SQL `BOOLEAN`, `UPDATE`·`DELETE`의 직접 조인, `FROM` 없는 `SELECT`, `GROUP BY`의 열 별칭 또는 위치.
- Redis 서버로서의 Oracle AI Database.

AI, ML, and Analytics 메뉴는 Vector Search, Select AI, Machine Learning, Graph Analytics, AI Enablement, Agent Engine, Private Agent Factory, Private AI Services Container를 모은다.

## 펼치지 않은 범위

- JSON Developer’s Guide의 경로 식, `JSON_VALUE`·`JSON_QUERY`·`JSON_TABLE`, 인덱싱, JSON Schema, 컬렉션 API의 상세.
- Duality 가이드의 중첩, 갱신 규칙, ETAG, GraphQL 생성, 스키마 진화 예.
- Vector Search 가이드의 임베딩 생성 파이프라인, 인덱스 작성, 하이브리드 검색, RAG 절차. Quick Start 페이지의 전체 실습 명령.
- SQL Property Graph, Spatial, Oracle Text, Machine Learning 가이드 본문.
- Select AI, Agent Engine, Private Agent Factory의 설정 절차.
- What’s New의 기능별 상세 페이지.
- LiveLabs의 Vector Search, Duality, Property Graph 워크숍.
