# Django 학습 노트

확인일: 2027-01-02

공식 출처:

- https://docs.djangoproject.com/
- https://docs.djangoproject.com/en/6.1/
- https://www.djangoproject.com/download/

이 폴더는 Django 공식 문서만 다룬다. Python 언어 문서는 [../python/](../python/)에 따로 있다. 문서 홈 [https://docs.djangoproject.com/](https://docs.djangoproject.com/)는 확인 시점에 [https://docs.djangoproject.com/en/6.1/](https://docs.djangoproject.com/en/6.1/)로 이동한다. [https://docs.djangoproject.com/en/stable/](https://docs.djangoproject.com/en/stable/)도 같은 6.1 문서로 이동한다. 확인 시점 최신 공식 릴리스는 Django 6.1.4다.

주간 변경 확인 때 다시 읽을 공식 주소:

- https://docs.djangoproject.com/
- https://docs.djangoproject.com/en/6.1/
- https://docs.djangoproject.com/en/6.1/contents/
- https://docs.djangoproject.com/en/6.1/intro/install/
- https://docs.djangoproject.com/en/6.1/topics/install/
- https://docs.djangoproject.com/en/6.1/intro/tutorial01/
- https://docs.djangoproject.com/en/6.1/intro/tutorial02/
- https://docs.djangoproject.com/en/6.1/intro/tutorial03/
- https://docs.djangoproject.com/en/6.1/intro/tutorial04/
- https://docs.djangoproject.com/en/6.1/intro/tutorial05/
- https://docs.djangoproject.com/en/6.1/intro/tutorial06/
- https://docs.djangoproject.com/en/6.1/intro/tutorial07/
- https://docs.djangoproject.com/en/6.1/intro/tutorial08/
- https://docs.djangoproject.com/en/6.1/topics/db/models/
- https://docs.djangoproject.com/en/6.1/topics/db/queries/
- https://docs.djangoproject.com/en/6.1/topics/http/urls/
- https://docs.djangoproject.com/en/6.1/topics/http/views/
- https://docs.djangoproject.com/en/6.1/topics/templates/
- https://docs.djangoproject.com/en/6.1/topics/forms/
- https://docs.djangoproject.com/en/6.1/ref/contrib/admin/
- https://docs.djangoproject.com/en/6.1/releases/6.1/
- https://www.djangoproject.com/download/

## 파일

튜토리얼 순서와 문서 홈의 층 순서를 섞어, 설치부터 배포까지 쓴다.

| 파일 | 공부하는 것 |
| --- | --- |
| [01-docs.md](01-docs.md) | 문서 구성, 버전, 6.1에서 달라진 사용 포인트 |
| [02-install.md](02-install.md) | Python, pip, 가상 환경, Django 설치와 확인 |
| [03-overview.md](03-overview.md) | Django at a glance의 모델·관리자·URL·뷰·템플릿 |
| [04-project-and-app.md](04-project-and-app.md) | 프로젝트와 앱, `startproject`, `startapp`, 첫 뷰 |
| [05-models.md](05-models.md) | 모델 정의, 필드, 관계, `Meta`, 상속 |
| [06-queries.md](06-queries.md) | QuerySet, 조회, 관계, `Q`, 집계 |
| [07-migrations.md](07-migrations.md) | `makemigrations`, `migrate`, 마이그레이션 작업 |
| [08-urls.md](08-urls.md) | URLconf, path converter, `include`, 이름과 네임스페이스 |
| [09-views.md](09-views.md) | 뷰 함수, 요청과 응답, 단축 함수, 클래스 기반 뷰, 비동기 |
| [10-templates.md](10-templates.md) | 템플릿 언어, 상속, 로더, `{% url %}`, `{% static %}` |
| [11-forms.md](11-forms.md) | Form, ModelForm, 검증, 폼셋, 파일 업로드 |
| [12-admin.md](12-admin.md) | 관리자 사이트 등록, ModelAdmin, 인라인, 액션 |
| [13-tutorial.md](13-tutorial.md) | 공식 튜토리얼 1~8편이 만드는 투표 앱의 흐름 |
| [14-static-files.md](14-static-files.md) | 정적 파일 찾기, 개발·운영 제공, 수집 |
| [15-settings-and-apps.md](15-settings-and-apps.md) | 설정, `INSTALLED_APPS`, `manage.py` 명령 |
| [16-testing.md](16-testing.md) | `TestCase`, 테스트 클라이언트, 실행 |
| [17-auth.md](17-auth.md) | 사용자, 권한, 로그인, 비밀번호 |
| [18-middleware-sessions-messages.md](18-middleware-sessions-messages.md) | 미들웨어, 세션, 메시지 |
| [19-security.md](19-security.md) | XSS, CSRF, SQL 주입, 클릭재킹, HTTPS |
| [20-i18n.md](20-i18n.md) | 번역 문자열, 메시지 파일, 시간대 |
| [21-cache.md](21-cache.md) | 캐시 백엔드, 사이트·뷰·조각 캐시 |
| [22-deployment.md](22-deployment.md) | WSGI·ASGI, 배포 점검표 |
| [23-common-tools.md](23-common-tools.md) | 메일, 페이지네이션, 로깅, 신호, 작업, 재사용 앱 |

이전의 짧은 파일 `01-docs.md`, `02-first-app.md`는 위 학습 노트로 바꿨다. `01-docs.md`는 문서 지도로 다시 썼다.

## 문서 입구

- 문서 홈: [https://docs.djangoproject.com/](https://docs.djangoproject.com/)
- Django 6.1 문서: [https://docs.djangoproject.com/en/6.1/](https://docs.djangoproject.com/en/6.1/)
- 자세한 목차: [https://docs.djangoproject.com/en/6.1/contents/](https://docs.djangoproject.com/en/6.1/contents/)
- 다운로드와 지원 기간: [https://www.djangoproject.com/download/](https://www.djangoproject.com/download/)

## 펼치지 않은 범위

요청한 주제는 설치, 프로젝트와 앱, 모델, 뷰, URL, 템플릿, 폼, 관리자, 그리고 공식 문서가 가르치는 주요 사용법을 중심으로 펼쳤다. 공식 페이지를 통째로 옮기지는 않았다. 아직도 본문을 노트에 옮기지 않은 공식 자료는 다음과 같다. 각 항목의 이유는 해당 노트 끝에도 적었다.

- GeoDjango의 설치, 공간 필드, 공간 조회, 지도. 지리 전용 프레임워크라 홈의 입구만 확인했다.
- 설정 전체 목록, 모델 필드 전체 레퍼런스, 템플릿 내장 태그·필터 전체, 폼 필드·위젯 전체, QuerySet 메서드 전체. 찾아보기용 목록이라 대표 사용만 적었다.
- PostgreSQL 전용 기능, 레거시 데이터베이스, 사용자 정의 필드·룩업·템플릿 백엔드·스토리지의 구현 세부.
- How-to의 서버별 설정 예 전체(Granian, Gunicorn, uWSGI, mod_wsgi, Daphne, Hypercorn, Uvicorn). 배포 노트는 인터페이스와 점검표만 적었다.
- Writing your first contribution. Django 자체에 기여하는 절차이고, 앱 사용법이 아니다.
- FAQ 나머지 질문, 커뮤니티 기여 절차, 공개된 보안 이슈 목록, API 안정성·폐기 타임라인의 항목별 표.
- Flatpages, Redirects, Sites, Syndication, Sitemaps, Content types, System check 항목별 목록, Serialization 포맷 세부.
- 인증 커스터마이즈의 백엔드 작성 세부, 비밀번호 해셔 구현, CSRF·CSP 레퍼런스의 옵션 표 전체.
