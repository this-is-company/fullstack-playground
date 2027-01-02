# URL 디스패처

확인일: 2027-01-02

공식 출처:

- https://docs.djangoproject.com/en/6.1/topics/http/urls/
- https://docs.djangoproject.com/en/6.1/intro/tutorial01/
- https://docs.djangoproject.com/en/6.1/intro/tutorial03/
- https://docs.djangoproject.com/en/6.1/intro/overview/

깨끗한 URL은 좋은 웹 애플리케이션의 중요한 세부다. Django는 URL을 원하는 대로 설계하게 하고, 프레임워크가 URL 모양을 제한하지 않는다. 앱의 URL을 설계하려면 URLconf라는 Python 모듈을 만든다. URL 경로 표현과 뷰의 대응이며, 다른 매핑을 가리킬 수 있고, 순수 Python이라 동적으로 만들 수도 있다. 활성 언어에 따라 URL을 번역하는 방법도 있다.

## 요청을 처리하는 순서

1. 루트 URLconf를 정한다. 보통 `ROOT_URLCONF`이지만, 미들웨어가 `HttpRequest.urlconf`를 넣으면 그것을 쓴다.
2. 그 모듈의 `urlpatterns`를 읽는다. `path()`와/또는 `re_path()`의 나열이어야 한다.
3. 요청 URL의 `path_info`와 패턴을 위에서부터 비교하고, 처음 맞는 것에서 멈춘다.
4. 맞은 뷰를 호출한다. 인자는 `HttpRequest`, 이름 없는 정규식 그룹의 위치 인자, 경로가 잡은 이름 있는 값, `path()`/`re_path()`의 `kwargs`다. `kwargs`가 경로 값을 덮어쓴다.
5. 맞는 패턴이 없거나 도중에 예외가 나면 오류 처리 뷰를 호출한다.

## path 예

```python
from django.urls import path
from . import views

urlpatterns = [
    path("articles/2003/", views.special_case_2003),
    path("articles/<int:year>/", views.year_archive),
    path("articles/<int:year>/<int:month>/", views.month_archive),
    path("articles/<int:year>/<int:month>/<slug:slug>/", views.article_detail),
]
```

값을 잡으려면 꺾쇠를 쓴다. converter를 붙일 수 있고, 없으면 `/`를 제외한 문자열이다. 앞에 슬래시를 붙이지 않는다. `/articles/2005/03/`은 셋째 패턴에 맞아 `month_archive(request, year=2005, month=3)`이 된다. `/articles/2003/`은 목록의 첫 패턴이 먼저 맞는다. 순서를 이용해 특수 사례를 앞에 둘 수 있다. `/articles/2003`은 각 패턴이 슬래시로 끝나야 하므로 맞지 않는다.

기본 converter:

- `str`: `/`를 제외한 비어 있지 않은 문자열. converter가 없을 때의 기본
- `int`: 0 또는 양의 정수. `int`를 돌려준다
- `slug`: ASCII 글자·숫자, 하이픈, 밑줄
- `uuid`: 대시가 있고 소문자인 UUID. `UUID` 인스턴스
- `path`: `/`를 포함한 비어 있지 않은 문자열. 경로 전체를 받을 때 쓴다

사용자 정의 converter를 등록할 수 있다. 정규식이 필요하면 `re_path()`를 쓴다. 이름 없는 그룹은 위치 인자로 넘어간다.

튜토리얼은 `<int:question_id>`가 `detail(request, question_id=34)`처럼 키워드 인자로 넘어간다고 보여 준다. 클래스 기반 `DetailView`로 바꿀 때는 경로 이름을 `<pk>`로 바꾼다.

## include와 네임스페이스

다른 URLconf는 `include()`로 넣는다. 맞은 앞부분을 잘라 나머지를 넘긴다. 잡은 값은 안쪽 URLconf로 전달된다. `include()`에 추가 키워드 인자를 넘길 수도 있다.

URL 패턴에 `name`을 주면 템플릿의 `{% url %}`와 코드의 `reverse()`로 주소를 만들 수 있다. 경로를 템플릿에 하드코딩하지 않게 된다.

```django
<li><a href="{% url 'polls:detail' question.id %}">{{ question.question_text }}</a></li>
```

앱이 여러 개면 URL 이름이 겹칠 수 있다. 앱 URLconf에 `app_name = "polls"`를 두고 `polls:detail`처럼 네임스페이스를 붙인다. 프로젝트 URLconf의 `include()`에도 네임스페이스를 줄 수 있다. 인스턴스 네임스페이스는 같은 앱을 여러 번 붙일 때 쓴다.

## 기타

뷰 인자의 기본값을 패턴에 둘 수 있다. URLconf는 로드할 때 컴파일되므로 일반적인 사이트에서 성능 문제는 드물다고 문서가 적는다. 오류 처리는 `handler404`, `handler500` 등을 루트 URLconf에 둔다.

활성 언어별 URL은 국제화 문서의 URL 절을 본다. [20-i18n.md](20-i18n.md)에 요지가 있다.

## 이 노트에서 이어서 볼 노트

- 뷰: [09-views.md](09-views.md)
- 튜토리얼의 URL: [13-tutorial.md](13-tutorial.md)

사용자 정의 converter 등록 코드 전체와 네임스페이스 역해석의 긴 예는 공식 URL 문서를 본다.
