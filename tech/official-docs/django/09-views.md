# 뷰

확인일: 2027-01-02

공식 출처:

- https://docs.djangoproject.com/en/6.1/topics/http/views/
- https://docs.djangoproject.com/en/6.1/topics/http/shortcuts/
- https://docs.djangoproject.com/en/6.1/topics/http/decorators/
- https://docs.djangoproject.com/en/6.1/topics/class-based-views/
- https://docs.djangoproject.com/en/6.1/topics/class-based-views/generic-display/
- https://docs.djangoproject.com/en/6.1/topics/class-based-views/generic-editing/
- https://docs.djangoproject.com/en/6.1/topics/class-based-views/mixins/
- https://docs.djangoproject.com/en/6.1/topics/async/
- https://docs.djangoproject.com/en/6.1/intro/tutorial03/
- https://docs.djangoproject.com/en/6.1/intro/tutorial04/
- https://docs.djangoproject.com/en/6.1/ref/request-response/

뷰는 요청을 받아 응답을 돌려주는 호출 가능 객체다. 함수일 수도 있고 클래스일 수도 있다. Django가 뷰에 요구하는 것은 `HttpResponse`이거나 예외다. 데이터베이스를 읽어도 되고, Django 템플릿이나 다른 템플릿을 써도 되며, PDF·XML·ZIP을 만들어도 된다.

## 함수 뷰

```python
from django.http import HttpResponse

def index(request):
    return HttpResponse("Hello, world. You're at the polls index.")
```

URLconf가 URL과 뷰를 잇는다. 객체가 없으면 `Http404`를 올린다. 루트 URLconf의 `handler404`, `handler500`, `handler403`, `handler400`으로 오류 화면을 바꿀 수 있다. `DEBUG`가 `True`이면 개발용 오류 화면이 나온다.

## 요청과 응답

`request`는 `HttpRequest`다. `request.method`, `request.GET`, `request.POST`, `request.FILES`, `request.user`, `request.session` 등을 쓴다. `request.POST` 값은 항상 문자열이다. 응답은 `HttpResponse`이고, 리다이렉트는 `HttpResponseRedirect`다. 상태 코드, 헤더, 내용을 담는다. `JsonResponse`, `FileResponse`, `StreamingHttpResponse`도 있다. `TemplateResponse`는 렌더링을 미룰 수 있는 응답이다.

## 단축 함수

자주 쓰는 조합은 `django.shortcuts`에 있다.

- `render(request, template, context)`: 템플릿을 렌더링한 `HttpResponse`
- `redirect()`: 모델, 뷰 이름, URL로 리다이렉트
- `get_object_or_404()`: `get()`하고 없으면 `Http404`
- `get_list_or_404()`: `filter()`하고 비면 `Http404`

모델 API가 `Http404`를 올리지 않는 이유는 모델 층을 뷰 층에 묶지 않기 위해서다. 느슨한 결합이 Django의 설계 목표이고, `django.shortcuts`에만 제한된 결합을 둔다.

## 데코레이터

`django.views.decorators.http`에는 `require_http_methods`, `require_GET`, `require_POST`, `require_safe`가 있다. 캐시 데코레이터는 캐시 문서에 있다. 로그인 제한은 `login_required`다. [17-auth.md](17-auth.md)를 본다.

## 클래스 기반 뷰

클래스 기반 뷰는 상속과 mixin으로 뷰를 구조화하고 코드를 재사용한다. 모든 클래스 뷰는 `View`를 바탕으로 URL 연결, HTTP 메서드 분기 등을 한다. `RedirectView`는 리다이렉트, `TemplateView`는 템플릿 렌더링을 더한다.

URLconf에서는 함수가 아니라 `as_view()`를 넘긴다.

```python
from django.urls import path
from django.views.generic import TemplateView

urlpatterns = [
    path("about/", TemplateView.as_view(template_name="about.html")),
]
```

`as_view()`에 넘긴 인자는 클래스 속성을 덮어쓴다. 더 강한 방법은 제네릭 뷰를 상속해 `template_name`이나 `get_context_data()`를 재정의하는 것이다. GET 외의 메서드는 `post()` 등을 정의한다.

표시용 제네릭 뷰는 `ListView`, `DetailView`다. 편집용은 `FormView`, `CreateView`, `UpdateView`, `DeleteView`다. mixin 문서는 `SingleObjectMixin`, `FormMixin` 등으로 동작을 조합하는 방법을 다룬다.

튜토리얼 4편은 목록·상세를 제네릭 뷰로 바꾼다.

```python
class IndexView(generic.ListView):
    template_name = "polls/index.html"
    context_object_name = "latest_question_list"

    def get_queryset(self):
        return Question.objects.order_by("-pub_date")[:5]

class DetailView(generic.DetailView):
    model = Question
    template_name = "polls/detail.html"
```

모델은 `model` 또는 `get_queryset()`으로 준다. `DetailView`의 기본 템플릿은 `<app>/<model>_detail.html`, `ListView`는 `<app>/<model>_list.html`이다. `DetailView`는 모델 이름으로 컨텍스트 변수 `question`을 만든다. `ListView`의 기본은 `question_list`이므로 `context_object_name`으로 바꾼다.

## 폼을 처리하는 뷰

튜토리얼의 투표 뷰는 POST를 처리한 뒤 항상 리다이렉트한다. 뒤로 가기로 데이터가 다시 제출되는 것을 막기 위해서다. `reverse("polls:results", args=(question.id,))`로 URL을 만든다. 폼 클래스와 `is_valid()`를 쓰는 일반 패턴은 [11-forms.md](11-forms.md)에 있다.

## 비동기 뷰

`async def`로 뷰를 선언하면 비동기 뷰가 된다. 클래스 기반 뷰는 `get()`, `post()` 같은 메서드를 `async def`로 둔다. `__init__()`이나 `as_view()`는 비동기로 두지 않는다. WSGI에서는 요청마다 일회용 이벤트 루프에서 돌아가므로 동시 비동기 HTTP 요청은 쓸 수 있지만, 비동기 스택의 이점(스레드 없이 많은 연결, 긴 폴링 등)은 ASGI 배포에서 얻는다.

ORM, 캐시, 인증, 세션, 신호에 비동기 API가 있다. 동기 코드는 `sync_to_async()`, 반대는 `async_to_sync()`로 잇는다. 비동기 안전하지 않은 동기 ORM을 비동기 뷰에서 직접 부르면 `SynchronousOnlyOperation`이 날 수 있다.

## 이 노트에서 이어서 볼 노트

- 템플릿: [10-templates.md](10-templates.md)
- 클래스 기반 뷰의 폼: [11-forms.md](11-forms.md)

요청·응답 객체의 속성과 메서드 전체, 제네릭 뷰 API의 메서드 표, mixin 레퍼런스 전체, CSV·PDF 생성 how-to는 이 노트에서 펼치지 않았다.
