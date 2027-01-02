# 템플릿

확인일: 2027-01-02

공식 출처:

- https://docs.djangoproject.com/en/6.1/topics/templates/
- https://docs.djangoproject.com/en/6.1/ref/templates/language/
- https://docs.djangoproject.com/en/6.1/intro/tutorial03/
- https://docs.djangoproject.com/en/6.1/intro/overview/
- https://docs.djangoproject.com/en/6.1/intro/tutorial06/
- https://docs.djangoproject.com/en/6.1/intro/tutorial07/
- https://docs.djangoproject.com/en/6.1/howto/custom-template-tags/

템플릿은 원하는 HTML의 고정된 부분과, 동적 내용을 끼워 넣는 문법을 담는다. 프로젝트는 템플릿 엔진을 하나 이상, 또는 템플릿을 안 쓰면 영 개로 설정할 수 있다. 내장 백엔드는 Django template language(DTL)와 Jinja2다. 다른 언어는 서드파티나 직접 만든 백엔드를 쓴다. 백엔드와 상관없이 템플릿을 찾고 렌더링하는 API가 있다. 로딩은 식별자로 템플릿을 찾아 보통 메모리 표현으로 컴파일하는 일이고, 렌더링은 컨텍스트로 보간해 문자열을 돌려주는 일이다.

특별한 이유가 없으면 DTL을 쓰라고 한다. 배포하는 앱의 템플릿은 특히 그렇다. admin 같은 contrib 앱도 DTL을 쓴다. 템플릿 시스템은 신뢰할 수 없는 템플릿 작성자에 대해 안전하지 않다. 사용자가 자기 템플릿을 넣게 하면 XSS나 민감한 속성 접근이 가능하다.

## 문법

템플릿은 컨텍스트와 함께 렌더링된다. 변수는 값으로 바뀌고, 태그는 실행되며, 나머지는 그대로 나간다. 주요 구성은 네 가지다.

변수는 `{{ first_name }}`이다. 점은 사전 키, 속성, 리스트 인덱스, 인자 없는 메서드 호출 순으로 시도한다. 튜토리얼의 `question.choice_set.all`은 `question.choice_set.all()`로 해석된다.

필터는 `{{ value|date:"F j, Y" }}`처럼 `|`로 붙인다. 인자를 받을 수 있고, 여러 필터를 이을 수 있다. `pluralize`는 투표 수 표시에 튜토리얼이 쓴다.

태그는 `{% for %}`, `{% if %}`, `{% block %}`, `{% extends %}`, `{% url %}`, `{% csrf_token %}`, `{% load %}`, `{% static %}` 등이다. 주석은 `{# ... #}`다.

자동 이스케이프가 기본이다. HTML에 위험한 문자는 안전하게 표시된다. 신뢰하는 HTML만 `safe` 필터나 `mark_safe`로 표시하고, 사용자 입력을 그대로 안전 처리하지 않는다. [19-security.md](19-security.md)를 본다.

## 상속과 앱 템플릿

```django
{% extends "base.html" %}
{% block content %}
...
{% endblock %}
```

`{% extends %}`는 파일의 첫 태그여야 한다. 자식은 기반이 정의한 블록만 채우면 된다.

기본 설정의 `DjangoTemplates`는 `APP_DIRS`가 `True`라서 `INSTALLED_APPS` 각 앱의 `templates` 폴더를 본다. 앱 템플릿은 `polls/templates/polls/index.html`처럼 앱 이름 하위 폴더에 둔다. 다른 앱과 이름이 겹치면 먼저 찾은 템플릿이 쓰이기 때문이다. 코드에서는 `polls/index.html`로 가리킨다.

프로젝트 공통 템플릿은 `TEMPLATES`의 `DIRS`에 경로를 넣는다. 튜토리얼 7편은 `BASE_DIR / "templates"`를 넣고, 관리자 `admin/base_site.html`을 덮어쓴다. 특정 앱의 템플릿은 그 앱 디렉터리에 두는 편이 재사용에 낫다.

## 뷰에서 쓰기

```python
from django.shortcuts import render

def index(request):
    latest_question_list = Question.objects.order_by("-pub_date")[:5]
    return render(request, "polls/index.html", {"latest_question_list": latest_question_list})
```

`loader.get_template()`으로 템플릿을 가져와 `render(context, request)`할 수도 있다. `render()`는 그 조합의 지름길이다.

하드코딩한 링크 대신 `{% url 'polls:detail' question.id %}`를 쓴다. 정적 파일은 `{% load static %}` 후 `{% static 'polls/style.css' %}`다.

## 설정

`TEMPLATES`는 백엔드 목록이다. 각 항목에 `BACKEND`, `DIRS`, `APP_DIRS`, `OPTIONS`가 있다. 기본 컨텍스트 프로세서는 `request`, auth, messages다. `OPTIONS`에 `debug` 등이 있다.

캐시된 템플릿 로더는 성능 문서가 다룬다. DTL 대신 Jinja2를 쓰는 선택도 성능 문서에 있다.

## 사용자 정의 태그와 필터

앱의 `templatetags` 패키지에 모듈을 두고 `template.Library()`로 등록한다. 단순 태그는 `@register.simple_tag`, 필터는 `@register.filter`, 컨텍스트를 쓰는 inclusion 태그는 `@register.inclusion_tag`다. `{% load %}`로 불러온다.

## 이 노트에서 이어서 볼 노트

- 정적 파일: [14-static-files.md](14-static-files.md)
- 번역 태그: [20-i18n.md](20-i18n.md)

내장 태그·필터 레퍼런스 전체, 템플릿 API의 `Engine`·`Context` 세부, 사용자 정의 백엔드 작성, Jinja2 백엔드 옵션은 이 노트에서 펼치지 않았다.
