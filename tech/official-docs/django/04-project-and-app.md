# 프로젝트와 앱 구조

확인일: 2027-01-02

공식 출처:

- https://docs.djangoproject.com/en/6.1/intro/tutorial01/
- https://docs.djangoproject.com/en/6.1/ref/applications/
- https://docs.djangoproject.com/en/6.1/ref/django-admin/
- https://docs.djangoproject.com/en/6.1/intro/reusable-apps/

튜토리얼 1편은 설치가 끝났다고 가정하고, 투표 앱의 요청과 응답까지 간다.

## 프로젝트 만들기

프로젝트는 데이터베이스 설정, Django 옵션, 앱별 설정을 포함한 한 Django 인스턴스의 설정 모음이다. 코드를 둘 디렉터리에서 다음을 실행한다.

```bash
django-admin startproject mysite djangotutorial
```

`djangotutorial` 안에 `mysite` 프로젝트가 생긴다. 바깥 디렉터리 이름은 Django에게 중요하지 않다. 프로젝트 이름으로 `django`나 `test`처럼 Python·Django 내장 이름과 겹치는 것은 피한다. `django-admin`이 안 되면 Problems running django-admin을 보라고 한다.

```text
djangotutorial/
    manage.py
    mysite/
        __init__.py
        settings.py
        urls.py
        asgi.py
        wsgi.py
```

- `manage.py`: 이 프로젝트와 상호 작용하는 명령줄 도구
- `mysite/`: 프로젝트의 Python 패키지. 가져올 때 `mysite.urls`처럼 쓴다
- `mysite/settings.py`: 설정
- `mysite/urls.py`: 사이트의 URL 목차
- `mysite/asgi.py`: ASGI 서버 진입점
- `mysite/wsgi.py`: WSGI 서버 진입점

애플리케이션 문서는 프로젝트를 Django 웹 애플리케이션이라고 부르기도 한다. 프로젝트는 설정 모듈로 정의되고, 루트 디렉터리(보통 `manage.py`가 있는 곳)에 따로 설치하지 않은 앱을 담는다. 픽스처, CSS, 템플릿처럼 특정 앱에 묶이지 않는 것도 프로젝트에 둘 수 있다.

## 개발 서버

```bash
python manage.py runserver
```

Windows에서는 `py manage.py runserver`다. 확인 시점 튜토리얼 출력 예는 Django 6.1, `http://127.0.0.1:8000/`이다. 적용하지 않은 마이그레이션 경고는 이 단계에서 무시해도 된다고 한다. 브라우저에서 열면 Congratulations 페이지가 보인다.

개발 서버는 Python으로만 쓴 가벼운 서버다. 운영 환경에서는 쓰지 말라고 경고한다. 다른 포트는 `runserver` 레퍼런스를 본다. 코드는 요청마다 필요하면 다시 읽지만, 파일을 추가하는 등 일부 작업은 서버를 다시 시작해야 한다.

## 앱 만들기

앱은 블로그, 공개 기록 데이터베이스, 작은 투표 앱처럼 무언가를 하는 웹 애플리케이션이다. 프로젝트는 한 웹사이트의 설정과 앱 모음이다. 프로젝트는 여러 앱을 담을 수 있고, 앱은 여러 프로젝트에 들어갈 수 있다. 앱은 Python 경로 어디에나 둘 수 있다. 튜토리얼은 `djangotutorial` 안에 둔다.

`manage.py`와 같은 디렉터리에서:

```bash
python manage.py startapp polls
```

```text
polls/
    __init__.py
    admin.py
    apps.py
    migrations/
        __init__.py
    models.py
    tests.py
    views.py
```

애플리케이션 문서는 앱을 기능 묶음을 제공하는 Python 패키지로 설명한다. 모델, 뷰, 템플릿, 템플릿 태그, 정적 파일, URL, 미들웨어 등을 포함할 수 있고, 보통 `INSTALLED_APPS`로 프로젝트에 연결한다. URLconf, `MIDDLEWARE` 등으로도 연결한다. 설치된 앱의 레지스트리는 `django.apps.apps`다.

`AppConfig`는 앱 작성자가 `apps.py`에 두는 설정이다. `name`은 앱 모듈의 점 경로, `label`은 짧은 이름, `verbose_name`, `default_auto_field` 등을 둘 수 있다. 재사용 앱 튜토리얼은 사용자가 `DEFAULT_AUTO_FIELD`를 바꿔도 마이그레이션이 흔들리지 않게 `default_auto_field`를 앱에 적으라고 한다. `INSTALLED_APPS`의 앱 레이블은 서로 달라야 하고, `auth`, `admin`, `messages` 같은 contrib 레이블과 겹치면 안 된다.

## 첫 뷰와 URLconf

```python
from django.http import HttpResponse

def index(request):
    return HttpResponse("Hello, world. You're at the polls index.")
```

브라우저에서 열려면 URL 설정이 필요하다. 앱의 `urls.py`를 만든다.

```python
from django.urls import path
from . import views

urlpatterns = [
    path("", views.index, name="index"),
]
```

프로젝트 루트 URLconf에 `include()`로 붙인다.

```python
from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("polls/", include("polls.urls")),
    path("admin/", admin.site.urls),
]
```

`path()`는 최소한 `route`와 `view`를 받는다. `include()`를 만나면 그때까지 맞은 URL을 잘라 내고 나머지를 포함된 URLconf에 넘긴다. 그래서 polls를 `/polls/`든 `/fun_polls/`든 붙여도 앱이 동작한다. 다른 URL 패턴을 넣을 때는 항상 `include()`를 쓰고, 예외는 기본 관리자 사이트의 `admin.site.urls`다.

`runserver` 후 `http://localhost:8000/polls/`를 연다. `/`가 아니라 `/polls/`인지 확인하라고 한다.

## 이 노트에서 이어서 볼 노트

- 모델과 관리자: [05-models.md](05-models.md), [12-admin.md](12-admin.md)
- URL 세부: [08-urls.md](08-urls.md)
- 재사용 패키지: [23-common-tools.md](23-common-tools.md)

애플리케이션 레지스트리의 초기화 순서와 문제 해결 절 전체는 이 노트에서 펼치지 않았다.
