# 공식 튜토리얼: 투표 앱

확인일: 2027-01-02

공식 출처:

- https://docs.djangoproject.com/en/6.1/intro/tutorial01/
- https://docs.djangoproject.com/en/6.1/intro/tutorial02/
- https://docs.djangoproject.com/en/6.1/intro/tutorial03/
- https://docs.djangoproject.com/en/6.1/intro/tutorial04/
- https://docs.djangoproject.com/en/6.1/intro/tutorial05/
- https://docs.djangoproject.com/en/6.1/intro/tutorial06/
- https://docs.djangoproject.com/en/6.1/intro/tutorial07/
- https://docs.djangoproject.com/en/6.1/intro/tutorial08/

튜토리얼은 공개 투표 사이트와 관리자 사이트를 만든다. 확인 시점은 Django 6.1, Python 3.12 이상이다. 막히면 FAQ의 Getting Help를 보라고 각 편이 안내한다. 아래는 여덟 편의 흐름과, 각 편이 새로 가르치는 사용이다. 코드 전체는 주제별 노트에 나누어 두었다.

## 1편. 요청과 응답

`django-admin startproject mysite djangotutorial`로 프로젝트를 만들고 `runserver`로 개발 서버를 켠다. `startapp polls`로 앱을 만들고, `index` 뷰가 `HttpResponse`를 돌려주게 한다. `polls/urls.py`와 프로젝트 URLconf의 `include("polls.urls")`로 `/polls/`에 연결한다. 자세한 구조는 [04-project-and-app.md](04-project-and-app.md)에 있다.

## 2편. 모델과 관리자

`settings.py`의 기본 데이터베이스는 SQLite다. 첫 실제 프로젝트에서는 PostgreSQL처럼 더 큰 데이터베이스를 고려하라고 한다. `TIME_ZONE`을 자신의 시간대로 맞춘다. 기본 앱 테이블을 위해 `migrate`한다.

`Question`과 `Choice` 모델을 쓰고, `polls.apps.PollsConfig`를 `INSTALLED_APPS`에 넣은 뒤 `makemigrations polls`와 `migrate`를 실행한다. 셸에서 객체를 만들고, `__str__()`와 `was_published_recently()`를 더하고, 관계 API로 선택지를 다룬다. `createsuperuser` 후 `/admin/`에 들어가 `admin.site.register(Question)`로 질문을 편집한다. 모델은 [05-models.md](05-models.md), 조회는 [06-queries.md](06-queries.md), 마이그레이션은 [07-migrations.md](07-migrations.md), 관리자는 [12-admin.md](12-admin.md)에 있다.

## 3편. 뷰와 템플릿

뷰는 특정 기능과 템플릿을 가진 페이지 종류다. 투표 앱의 뷰는 질문 목록, 질문 상세와 투표 폼, 결과, 투표 처리다. `detail`, `results`, `vote`에 `<int:question_id>`를 붙인다. 요청은 `ROOT_URLCONF`의 `mysite.urls`에서 `polls/`를 떼고 나머지를 `polls.urls`에 넘긴다.

뷰는 `HttpResponse` 또는 `Http404`다. 목록을 Python 문자열로 붙이면 디자인이 뷰에 박히므로 템플릿으로 나눈다. 템플릿 경로는 `polls/templates/polls/index.html`이고, 이름은 `polls/index.html`이다. `render()`와 `get_object_or_404()`를 쓴다. 링크는 `{% url 'detail' question.id %}`에서 네임스페이스를 붙여 `{% url 'polls:detail' question.id %}`로 바꾼다. [08-urls.md](08-urls.md), [09-views.md](09-views.md), [10-templates.md](10-templates.md)를 본다.

## 4편. 폼과 제네릭 뷰

상세 템플릿에 POST 폼과 `{% csrf_token %}`를 넣는다. `vote`는 선택한 `Choice`의 표를 `F("votes") + 1`로 올리고, 성공하면 결과로 리다이렉트한다. 선택이 없으면 오류와 함께 폼을 다시 보여 준다.

목록·상세·결과는 데이터베이스에서 꺼내 템플릿을 돌려주는 흔한 패턴이라 `ListView`와 `DetailView`로 바꾼다. URL의 기본 키 이름은 `pk`가 된다. 튜토리얼은 핵심을 익히려고 먼저 함수 뷰를 짜고 나중에 제네릭 뷰로 바꾼다. 실제 앱에서는 처음부터 맞는지 보고 제네릭 뷰를 고른다고 한다.

## 5편. 테스트

자동 테스트는 코드가 의도대로 동작하는지 시스템이 대신 확인한다. 시간을 아끼고, 문제를 찾고, 코드의 의도를 드러내고, 팀이 서로 깨뜨리지 않게 한다. 튜토리얼은 `was_published_recently()`가 미래 날짜에도 `True`를 주는 버그를 셸로 확인한 뒤 테스트로 고정한다.

```python
class QuestionModelTests(TestCase):
    def test_was_published_recently_with_future_question(self):
        time = timezone.now() + datetime.timedelta(days=30)
        future_question = Question(pub_date=time)
        self.assertIs(future_question.was_published_recently(), False)
```

`python manage.py test polls`는 테스트용 데이터베이스를 만들고, `test`로 시작하는 메서드를 실행한다. 고친 메서드는 현재보다 하루 전 이후이면서 현재 이하일 때만 참이다. 이어서 과거·최근·미래 질문을 더 검사하고, 테스트 클라이언트로 뷰를 호출한다. 미래 질문이 목록에 나오지 않게 뷰를 고치고, `DetailView`도 같은 규칙으로 검사한다. 자세한 테스트는 [16-testing.md](16-testing.md)에 있다.

## 6편. 정적 파일

이미지, JavaScript, CSS를 정적 파일이라고 한다. `django.contrib.staticfiles`는 앱마다 흩어진 정적 파일을 운영에서 제공하기 쉬운 한곳으로 모은다. `polls/static/polls/style.css`에 두고 `{% load static %}`와 `{% static 'polls/style.css' %}`로 연결한다. 배경 이미지는 CSS 안에서 상대 경로로 가리킨다. `{% static %}`는 Django가 만들지 않는 정적 파일 안에서는 쓸 수 없다. [14-static-files.md](14-static-files.md)를 본다.

## 7편. 관리자 사이트 다듬기

`QuestionAdmin`으로 필드 순서와 `fieldsets`를 바꾸고, `ChoiceInline`으로 질문 화면에서 선택지를 편집한다. `TabularInline`이 더 좁다. 목록에는 `list_display`, `@admin.display`, `list_filter`, `search_fields`를 넣는다. 프로젝트 `templates`와 `DIRS`를 두고 `admin/base_site.html`을 덮어써 "Django administration" 문구를 바꾼다. [12-admin.md](12-admin.md)를 본다.

## 8편. 서드파티 패키지

Django의 강점 하나는 서드파티 패키지 생태계다. 튜토리얼은 Django Debug Toolbar를 예로 든다. 가상 환경에서 `python -m pip install django-debug-toolbar`로 설치한다. Django와 붙는 패키지는 보통 `INSTALLED_APPS`에 넣고, 어떤 패키지는 URLconf도 고친다. Debug Toolbar의 설치 단계는 패키지 문서가 Django와 따로 바뀔 수 있어 튜토리얼이 반복하지 않는다. 설치 후 `/admin/` 오른쪽에 DjDT 손잡이가 보인다.

문제가 있으면 패키지 문서의 Tips, 이슈 트래커, Django Forum, Discord를 보라고 한다. 다른 패키지는 Django Packages에서 찾는다. 유지보수가 잘 되는지는 최근 갱신 등을 본다. 초보 튜토리얼은 여기서 끝나고, 재사용 앱 고급 튜토리얼을 가리킨다. 재사용 앱은 [23-common-tools.md](23-common-tools.md)에 있다.

## 이 노트에서 이어서 볼 노트

주제별 사용법은 위 링크의 노트를 본다. 튜토리얼 화면 캡처와 브라우저 스크린샷은 글이 아니라서 옮기지 않았다. Writing your first contribution은 Django 자체 기여 절차라 이 폴더에서 본문을 펼치지 않았다.
