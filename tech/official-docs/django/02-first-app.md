# Django 첫 앱: 요청, 모델, 뷰

확인일: 2027-01-01

공식 출처:

- https://docs.djangoproject.com/en/6.1/intro/tutorial01/
- https://docs.djangoproject.com/en/6.1/intro/tutorial02/
- https://docs.djangoproject.com/en/6.1/intro/tutorial03/

튜토리얼은 투표 앱을 만든다. 확인 시점 튜토리얼은 Django 6.1용이며 Python 3.12 이상을 지원한다고 적혀 있다.

## 프로젝트와 앱

프로젝트는 한 웹사이트의 설정과 앱 모음이고, 앱은 투표처럼 무언가를 하는 웹 애플리케이션이다.

```bash
django-admin startproject mysite djangotutorial
python manage.py runserver
python manage.py startapp polls
```

개발 서버는 개발 중에만 쓰고 운영 환경에는 쓰지 말라고 튜토리얼이 경고한다.

```python
from django.http import HttpResponse

def index(request):
    return HttpResponse("Hello, world. You're at the polls index.")
```

```python
from django.urls import path
from . import views

urlpatterns = [
    path("", views.index, name="index"),
]
```

프로젝트의 루트 URLconf는 `include()`로 앱의 URLconf를 붙인다.

## 모델

모델은 데이터의 단일하고 확정적인 정보원이다. Django는 데이터 모델을 한곳에 정의하고 마이그레이션을 그로부터 이끌어 낸다.

```python
from django.db import models

class Question(models.Model):
    question_text = models.CharField(max_length=200)
    pub_date = models.DateTimeField("date published")

class Choice(models.Model):
    question = models.ForeignKey(Question, on_delete=models.CASCADE)
    choice_text = models.CharField(max_length=200)
    votes = models.IntegerField(default=0)
```

앱을 쓰려면 `INSTALLED_APPS`에 설정 클래스를 넣고 `python manage.py migrate`로 테이블을 만든다. 기본 데이터베이스는 SQLite다.

## 뷰와 템플릿

뷰는 `HttpResponse`를 돌려주거나 `Http404`를 올린다. `<int:question_id>`는 경로 일부를 뷰의 인자로 넘긴다.

```python
from django.shortcuts import get_object_or_404, render
from .models import Question

def detail(request, question_id):
    question = get_object_or_404(Question, pk=question_id)
    return render(request, "polls/detail.html", {"question": question})
```

템플릿의 `{% url 'polls:detail' question.id %}`는 URLconf의 이름으로 링크를 만든다. `render()`는 템플릿을 렌더링해 `HttpResponse`를 돌려주는 지름길이다.

튜토리얼 4편 이후의 폼과 테스트는 이 노트에서 펼치지 않았다.
