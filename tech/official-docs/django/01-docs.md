# Django 공식 문서의 구성

확인일: 2027-01-02

공식 출처:

- https://docs.djangoproject.com/
- https://docs.djangoproject.com/en/6.1/
- https://docs.djangoproject.com/en/6.1/contents/
- https://docs.djangoproject.com/en/6.1/releases/6.1/
- https://docs.djangoproject.com/en/6.1/faq/general/
- https://docs.djangoproject.com/en/6.1/faq/install/
- https://www.djangoproject.com/download/
- https://docs.djangoproject.com/en/6.1/misc/design-philosophies/

문서 홈 [https://docs.djangoproject.com/](https://docs.djangoproject.com/)는 확인 시점에 [https://docs.djangoproject.com/en/6.1/](https://docs.djangoproject.com/en/6.1/)로 이동한다. Django Software Foundation의 공식 문서다. 페이지 하단 저작권 표기는 2005–2026이고, 다운로드 페이지의 저작권 표기는 2005–2027이다.

## 문서가 나뉘는 방식

- Tutorials: 웹 애플리케이션을 만드는 단계를 손으로 이끈다. Django나 웹 개발이 처음이면 여기부터 본다.
- Topic guides: 핵심 주제와 개념의 배경을 설명한다.
- Reference guides: API와 동작 방식의 기술 레퍼런스다. 핵심 개념을 안다는 전제로 적는다.
- How-to guides: 구체적인 문제의 절차다. 튜토리얼보다 앞선 내용을 다룬다.

도움이 필요하면 FAQ, Index, Module Index, 자세한 목차, FAQ의 Getting Help를 보라고 문서 홈이 안내한다. 버그는 ticket tracker에 보고한다.

## 첫 단계와 튜토리얼

From scratch는 Overview와 Installation이다. 튜토리얼은 Requests and responses, Models and the admin site, Views and templates, Forms and generic views, Testing, Static files, Customizing the admin site, Adding third-party packages다. 고급 튜토리얼은 재사용 가능한 앱 작성과 첫 기여다.

튜토리얼은 투표 앱을 만든다. 공개 사이트에서 투표를 보고 투표하고, 관리자 사이트에서 투표를 추가·변경·삭제한다. 확인 시점 튜토리얼은 Django 6.1용이며 Python 3.12 이상을 지원한다고 적혀 있다.

## 문서 홈이 나누는 층

- 모델 층: 모델, 필드, QuerySet, 마이그레이션, 트랜잭션, 집계, 검색, 여러 데이터베이스
- 뷰 층: URLconf, 뷰 함수, 요청과 응답, 클래스 기반 뷰, 미들웨어, 파일 업로드, 비동기
- 템플릿 층: 디자이너용 언어와 태그, 프로그래머용 템플릿 API
- 폼, 설정, 테스트, 배포, 관리자 사이트, 보안, 국제화
- 인증, 캐시, 세션, 정적 파일, 메일, 작업 같은 공통 도구

보안 절에는 개요, 공개된 보안 이슈, 클릭재킹, CSRF, 암호학적 서명, 보안 미들웨어, Content Security Policy가 있다.

## 버전과 Python

설치 FAQ는 Django 6.1이 Python 3.12, 3.13, 3.14, 3.15(3.15는 6.1.3부터)를 지원한다고 적는다. 각 Python 버전은 최신 마이크로 릴리스만 공식 지원한다. 수명이 끝난 Python은 Django와 함께 쓰지 말라고 한다.

다운로드 페이지는 확인 시점 최신 공식 버전을 6.1.4로 적고, Linux/macOS에서는 `python -m pip install Django==6.1.4`, Windows에서는 `py -m pip install Django==6.1.4`를 안내한다. 패치 릴리스는 관련 기능 릴리스와 호환되므로, 최신 패치로 올릴지를 물으면 항상 예라고 한다.

지원 표(확인 시점):

| 릴리스 | 최신 | 주류 지원 종료 | 연장 지원 종료 |
| --- | --- | --- | --- |
| 5.2 LTS | 5.2.20 | 2025-12-03 | 2028-04 |
| 6.0 | 6.0.11 | 2026-08-04 | 2027-04 |
| 6.1 | 6.1.4 | 2027-04 | 2027-12 |

예정: 6.2 LTS는 2027-04, 이후 2028과 2029가 있다. 기능 릴리스는 Django 2028부터 YYYY 형식을 쓰고 매년 1월에 낸다. 그 이전은 A.B 형식이며 대략 8개월마다 냈다. 6.2가 이전 버전·지원 정책의 마지막 릴리스다. 2028부터는 모든 기능 릴리스가 같은 3년 지원을 받는다.

FAQ는 운영 코드에는 안정 릴리스를 쓰라고 한다. 개발 버전은 최신 기능을 시험하고 버그를 찾는 사람에게 맞다.

## Django 6.1에서 사용법이 달라진 점

6.1 릴리스 노트(2026-08-05)가 적는 주요 변화 중 사용과 직접 닿는 것은 다음과 같다.

- 모델 필드 fetch mode. 기본 `FETCH_ONE`은 현재 인스턴스의 빠진 필드만 가져온다. `FETCH_PEERS`는 같은 QuerySet에서 온 인스턴스의 빠진 필드를 한꺼번에 가져와, 관리할 prefetch 목록 없이 N+1을 두 번의 조회로 줄일 수 있다. `FETCH_RAISE`는 `FieldFetchBlocked`를 올린다. `QuerySet.fetch_mode()`로 켠다.
- `ForeignKey.on_delete`에 데이터베이스 수준의 `DB_CASCADE` 등이 추가되었다.
- `MAILERS` 설정으로 여러 메일 백엔드를 둘 수 있다. 기존 프로젝트에서는 아직 기본으로 켜지지 않는다. Django 2028(이전 표기 7.0)에서 `EMAIL_BACKEND`와 `EMAIL_*`를 대체할 예정이며, 그때까지 옛 설정은 동작하지만 폐기 경고를 낸다. 보내기 함수의 `using`과 `mail.mailers[alias]`로 고른다.
- 캘린더 버전. 이전에 7.0, 7.1로 계획된 릴리스는 2028, 2029가 되었다. `RemovedInDjango70Warning`은 `RemovedInDjango2028Warning`으로 바뀌었다.
- 관리자 로그인 뷰는 인증된 사용자를 항상 인덱스 대신, 있으면 `next` URL로 보낸다.
- PostgreSQL 14, MySQL 8.4 미만, MariaDB 10.11 미만 지원이 끝났다.

## 이름과 설계 철학

FAQ는 Django가 1930~1950년대 기타리스트 Django Reinhardt의 이름을 땄고, 발음은 JANG-oh이며 D는 묵음이라고 적는다. 프로젝트는 신문사 웹 운영에서 나와 2005년에 공개되었다.

설계 철학 문서는 느슨한 결합, 적은 코드, 빠른 개발, DRY를 적는다. 템플릿은 웹 요청을 모르고, 데이터베이스 층은 표시를 모르며, 뷰는 어떤 템플릿을 쓰는지 신경 쓰지 않는다. 모델은 데이터의 단일하고 확정적인 정보원이다.

## 이 노트에서 이어서 볼 노트

- 설치: [02-install.md](02-install.md)
- 한눈에 보기: [03-overview.md](03-overview.md)
- 튜토리얼 흐름: [13-tutorial.md](13-tutorial.md)

FAQ 나머지 질문, 커뮤니티·기여 절차, 공개된 보안 이슈 목록, 폐기 타임라인 항목별 표는 이 노트에서 펼치지 않았다.
