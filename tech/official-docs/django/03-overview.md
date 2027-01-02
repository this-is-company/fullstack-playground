# Django at a glance

확인일: 2027-01-02

공식 출처:

- https://docs.djangoproject.com/en/6.1/intro/overview/

이 페이지는 데이터베이스를 쓰는 웹 앱을 Django로 어떻게 쓰는지 기술적인 윤곽만 준다. 튜토리얼도 레퍼런스도 아니라고 스스로 적는다. 프로젝트를 시작할 때는 튜토리얼이나 더 자세한 문서로 가면 된다. Django는 빠른 뉴스룸 환경에서 만들어져, 흔한 웹 개발 작업을 빠르고 쉽게 하도록 설계되었다.

## 모델

데이터베이스 없이도 Django를 쓸 수 있지만, 데이터베이스 배치를 Python 코드로 적는 ORM이 들어 있다. 아래는 기자와 기사 예다.

```python
from django.db import models

class Reporter(models.Model):
    full_name = models.CharField(max_length=70)

    def __str__(self):
        return self.full_name

class Article(models.Model):
    pub_date = models.DateField()
    headline = models.CharField(max_length=200)
    content = models.TextField()
    reporter = models.ForeignKey(Reporter, on_delete=models.CASCADE)

    def __str__(self):
        return self.headline
```

테이블은 명령으로 만든다.

```bash
python manage.py makemigrations
python manage.py migrate
```

`makemigrations`는 모델을 보고 아직 없는 테이블의 마이그레이션을 만들고, `migrate`는 마이그레이션을 실행해 테이블을 만든다.

## 공짜 API

코드 생성 없이 데이터 접근 API가 생긴다. 객체를 만들고 `save()`를 호출해야 데이터베이스에 들어간다. 필드는 Python 속성이다. `get(id=1)`, `get(full_name__startswith="John")`처럼 조회하고, 없으면 `DoesNotExist`가 난다. 기사에서 `a.reporter`로 기자에 접근하고, 기자에서 `r.article_set.all()`로 기사에 접근한다. `Article.objects.filter(reporter__full_name__startswith="John")`처럼 관계를 따라가며 JOIN을 만든다. 속성을 바꾸고 `save()`, 지울 때는 `delete()`다.

## 관리자 인터페이스

모델이 있으면 Django가 인증된 사용자가 객체를 추가·변경·삭제하는 관리 화면을 만들 수 있다. 필요한 단계는 관리자 사이트에 모델을 등록하는 것이다.

```python
from django.contrib import admin
from . import models

admin.site.register(models.Article)
```

사이트를 직원이나 고객, 또는 자신이 편집하는 경우를 위한 화면이다. 흔한 흐름은 모델을 만들고 관리자 사이트를 빨리 켜서 데이터를 채우게 한 뒤, 공개 화면에 데이터를 보여 주는 방식을 개발하는 것이다.

## URL

좋은 URL 설계를 권하고, `.php`나 `.asp` 같은 군더더기를 URL에 넣지 않는다. URL을 설계하려면 URLconf라는 Python 모듈을 만든다. 앱의 목차이며, URL 패턴과 Python 콜백(뷰)을 잇고, URL을 Python 코드에서 떼어 놓는다.

```python
from django.urls import path
from . import views

urlpatterns = [
    path("articles/<int:year>/", views.year_archive),
    path("articles/<int:year>/<int:month>/", views.month_archive),
    path("articles/<int:year>/<int:month>/<int:pk>/", views.article_detail),
]
```

요청이 오면 패턴을 위에서부터 보고 처음 맞는 것에서 멈춘다. 맞는 것이 없으면 404 뷰를 호출한다. 패턴은 로드할 때 정규식으로 컴파일된다. `/articles/2005/05/39323/`이면 `article_detail(request, year=2005, month=5, pk=39323)`이 호출된다.

## 뷰

뷰는 요청한 페이지의 내용을 담은 `HttpResponse`를 돌려주거나, `Http404` 같은 예외를 올린다. 나머지는 개발자 몫이다. 보통 매개변수로 데이터를 가져오고, 템플릿을 불러, 데이터로 렌더링한다.

```python
from django.shortcuts import render
from .models import Article

def year_archive(request, year):
    a_list = Article.objects.filter(pub_date__year=year)
    context = {"year": year, "article_list": a_list}
    return render(request, "news/year_archive.html", context)
```

## 템플릿

설정 `TEMPLATES`의 `DIRS`에 템플릿을 찾을 디렉터리 목록을 둔다. 첫 디렉터리에 없으면 다음을 본다.

```django
{% extends "base.html" %}

{% block title %}Articles for {{ year }}{% endblock %}

{% block content %}
<h1>Articles for {{ year }}</h1>
{% for article in article_list %}
    <p>{{ article.headline }}</p>
    <p>By {{ article.reporter.full_name }}</p>
    <p>Published {{ article.pub_date|date:"F j, Y" }}</p>
{% endfor %}
{% endblock %}
```

변수는 이중 중괄호다. 점 조회는 속성, 딕셔너리 키, 인덱스, 함수 호출을 한다. `|`는 필터이고, `date` 필터는 datetime을 지정한 형식으로 만든다. 필터를 이어 붙일 수 있고, 사용자 정의 필터와 태그를 쓸 수 있다. `{% extends "base.html" %}`는 템플릿 상속이다. 기반 템플릿이 블록을 정의하고 자식이 채운다. 사이트 디자인을 기반 템플릿 하나로 바꿀 수 있고, 기반만 바꿔 모바일용 화면을 만들 수도 있다.

```django
{% load static %}
<html lang="en">
<head>
    <title>{% block title %}{% endblock %}</title>
</head>
<body>
    <img src="{% static 'images/sitelogo.png' %}" alt="Logo">
    {% block content %}{% endblock %}
</body>
</html>
```

Django 템플릿을 꼭 쓸 필요는 없고, 데이터베이스 API도 꼭 쓸 필요는 없다. 모델, 뷰, 템플릿은 서로 분리되어 있다.

## 이 페이지가 더 가리키는 것

캐시(memcached 등), RSS·Atom 피드, 관리자 사이트의 더 많은 기능이 있다고만 적고, 다음 단계는 설치, 튜토리얼, 커뮤니티라고 한다.

자세한 사용은 [05-models.md](05-models.md), [08-urls.md](08-urls.md), [09-views.md](09-views.md), [10-templates.md](10-templates.md), [12-admin.md](12-admin.md)에 있다.
