# 공통 도구와 재사용 앱

확인일: 2027-01-02

공식 출처:

- https://docs.djangoproject.com/en/6.1/topics/email/
- https://docs.djangoproject.com/en/6.1/releases/6.1/
- https://docs.djangoproject.com/en/6.1/topics/pagination/
- https://docs.djangoproject.com/en/6.1/topics/logging/
- https://docs.djangoproject.com/en/6.1/topics/signals/
- https://docs.djangoproject.com/en/6.1/topics/tasks/
- https://docs.djangoproject.com/en/6.1/topics/db/transactions/
- https://docs.djangoproject.com/en/6.1/intro/reusable-apps/
- https://docs.djangoproject.com/en/6.1/intro/tutorial08/
- https://docs.djangoproject.com/en/6.1/ref/contrib/gis/
- https://docs.djangoproject.com/en/6.1/howto/custom-management-commands/

문서 홈의 Common web application tools와 고급 튜토리얼 가운데, 앞 노트에 나누지 않은 사용을 모은다.

## 메일

`django.core.mail`은 Python `email`과 `smtplib`를 감싼다. 개발 중에는 콘솔이나 파일로, 운영에서는 SMTP나 메일 서비스로 보낼 수 있다.

```python
from django.core.mail import send_mail

send_mail(
    "Subject here",
    "Here is the message.",
    "from@example.com",
    ["to@example.com"],
)
```

HTML과 평문을 함께 보내려면 `EmailMultiAlternatives`를 쓴다. 템플릿으로 본문을 만들 수 있다. 첨부와 헤더도 메시지 객체에 넣는다. `send_mass_mail`은 연결을 재사용한다. 테스트에서는 locmem 백엔드와 `mail.outbox`를 쓴다. `sendtestemail`로 설정을 시험한다.

6.1의 `MAILERS`는 `CACHES`처럼 여러 메일 백엔드를 별칭으로 둔다. 보내기 함수의 `using` 또는 `mail.mailers[alias]`로 고른다. 기존 프로젝트에서는 아직 기본이 아니며, `EMAIL_BACKEND`와 `EMAIL_*`는 동작하지만 폐기 경고가 나고 Django 2028에서 대체될 예정이다. `mail.mailers["default"]`는 `MAILERS`와 옛 설정 모두에서 기본 메일러를 돌려준다.

## 페이지네이션

여러 쪽으로 나눈 데이터와 이전/다음 링크를 돕는다. 내부적으로 `Paginator`가 목록이나 QuerySet을 `Page`로 나눈다.

```python
from django.core.paginator import Paginator
p = Paginator(objects, 2)
page1 = p.page(1)
page1.object_list
```

`count`, `num_pages`, `page_range`가 있다. 없는 쪽은 `EmptyPage`, 숫자가 아니면 `PageNotAnInteger`다. `ListView`는 `paginate_by`로 같은 일을 한다. 템플릿에서는 `page_obj`와 `paginator`를 쓴다.

## 로깅

Django는 Python `logging`을 쓴다. `LOGGING` 설정에 포매터, 핸들러, 로거, 필터를 사전으로 둔다. `django` 로거와 요청 로거 `django.request`, 데이터베이스 `django.db.backends`, 보안 `django.security`가 기본으로 쓰인다. 앱에서는 `logging.getLogger(__name__)`을 쓴다. `DEBUG`와 `LOGGING`이 없으면 기본 구성이 콘솔 출력을 정한다.

## 신호

신호는 어떤 일이 일어났음을 다른 곳에 알린다. 모델 저장 전후 `pre_save`/`post_save`, 삭제, 요청 시작·끝, 마이그레이션 전후 등이 내장되어 있다. 수신 함수를 만들고 `Signal.connect()` 또는 `@receiver`로 연결한다. 연결은 앱의 `AppConfig.ready()`에서 하는 것이 흔하다. 같은 프로세스 안에서만 전달되며, 요청을 넘나드는 작업 큐가 아니다.

## 트랜잭션

기본은 자동 커밋이다. 여러 쓰기를 한 단위로 묶으려면 `transaction.atomic()`을 쓴다. 블록이 예외 없이 끝나면 커밋, 예외가 나면 롤백한다. 중첩 `atomic()`은 저장점을 쓴다. 커밋된 뒤에 할 일은 `transaction.on_commit()`에 넣는다. 메일 발송처럼 롤백되면 안 되는 부작용에 쓴다. `ATOMIC_REQUESTS`를 켜면 요청 하나가 트랜잭션이 된다. 테스트의 `TestCase`도 트랜잭션으로 격리한다.

## 백그라운드 작업

6.0부터 Tasks 프레임워크가 있다. HTTP 요청 밖에서, 나중에, 다른 곳에서 코드를 실행해 요청을 빠르게 유지한다. 메일 발송을 응답 전에 끝낼 필요가 없을 때가 예다. Django는 작업을 정의하고 대기열에 넣으며 결과를 다루지만, 실행하는 워커는 제공하지 않는다. 내장 백엔드는 개발과 테스트용이다. 운영에서는 실제로 작업을 실행하는 백엔드와 인프라가 필요하다. 설정은 `TASKS`다. 이전 버전용 백포트는 django-tasks다.

작업은 `@task`로 정의하고 `.enqueue()`로 넣는다. 결과는 작업 id로 조회한다. 워커와 큐 저장소의 선택은 커뮤니티 생태계 문서를 보라고 한다.

## 재사용 앱

고급 튜토리얼은 투표 앱을 다른 프로젝트와 다른 사람이 설치할 수 있는 Python 패키지로 만든다. Python 패키지는 관련 코드를 묶고 `__init__.py`가 있어야 가져올 수 있다. Django 앱은 Django 프로젝트에서 쓰려고 만든 Python 패키지이며, models, tests, urls, views 같은 관례를 따를 수 있다.

튜토리얼이 끝난 프로젝트에서 polls의 템플릿과 정적 파일은 이미 앱 안에 있다. 프로젝트 템플릿과 앱 템플릿을 나눈 이유가 여기서 분명해진다. polls 디렉터리를 새 프로젝트에 복사할 수는 있지만, 배포하려면 패키징이 필요하다.

패키지 이름은 PyPI와 겹치지 않게 하고, Django용은 `django-` 접두, 모듈은 `django_` 접두를 권한다. 앱 레이블은 `INSTALLED_APPS`에서 유일해야 한다. 튜토리얼은 `polls`를 `django_polls`로 옮기고, `PollsConfig`의 `name`과 `label`, `default_auto_field`를 고친다. `README.rst`, `LICENSE`, `pyproject.toml`을 두고 setuptools로 빌드한다. 가상 환경에 설치해 다른 프로젝트의 `INSTALLED_APPS`에 넣는다. 공개는 PyPI에 올리는 절차를 따른다.

서드파티 패키지를 프로젝트에 넣는 방법은 튜토리얼 8편과 [13-tutorial.md](13-tutorial.md)에 있다.

## 이 노트에서 펼치지 않은 공통 주제

- GeoDjango: 지리 웹 프레임워크. 홈은 튜토리얼, 설치, 모델 API, 공간 조회, 지도를 안내한다. 공간 데이터베이스와 GIS 라이브러리가 필요해 이 폴더에서는 입구만 확인했다.
- Syndication(RSS/Atom), Sitemaps, Serialization, Flatpages, Redirects, Sites, Content types와 generic relations, Conditional content processing, System check 항목 목록, Unicode, Data validation의 검증기 전체 목록.
- 사용자 정의 관리 명령의 옵션 파싱 전체. 뼈대만 [15-settings-and-apps.md](15-settings-and-apps.md)에 적었다.
- Writing your first contribution. Django 저장소에 기여하는 절차다.

메일 문서의 백엔드별 옵션, 페이지네이션의 템플릿 예 전체, 로깅 설정 사전 전체, 신호 레퍼런스, Tasks의 백엔드 API 세부는 공식 페이지를 본다.
