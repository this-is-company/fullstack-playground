# 폼

확인일: 2027-01-02

공식 출처:

- https://docs.djangoproject.com/en/6.1/topics/forms/
- https://docs.djangoproject.com/en/6.1/topics/forms/modelforms/
- https://docs.djangoproject.com/en/6.1/topics/forms/formsets/
- https://docs.djangoproject.com/en/6.1/topics/forms/media/
- https://docs.djangoproject.com/en/6.1/ref/forms/api/
- https://docs.djangoproject.com/en/6.1/intro/tutorial04/
- https://docs.djangoproject.com/en/6.1/topics/http/file-uploads/
- https://docs.djangoproject.com/en/6.1/ref/validators/

방문자의 입력을 받는 사이트라면 폼이 필요하다. Django 폼은 렌더링할 데이터를 준비하고, HTML을 만들고, 제출된 데이터를 받아 처리한다. 직접 다 짤 수도 있지만, Django가 그 일의 많은 부분을 더 안전하게 처리할 수 있다고 문서가 적는다. 커뮤니티 렌더링 도구는 Django Packages의 Forms를 보라고 한다.

## HTML 폼과 GET, POST

HTML 폼은 `<form>` 안의 입력 모음이다. 데이터를 보낼 URL(`action`)과 HTTP 메서드(`method`)가 필요하다. 폼에 쓰는 메서드는 GET과 POST다. 시스템 상태를 바꾸는 요청은 POST를 쓴다. GET은 URL에 데이터가 붙어 북마크·공유에 맞고, 검색에 쓴다. 비밀번호를 GET으로 보내면 URL, 방문 기록, 서버 로그에 남는다. POST와 CSRF 보호가 접근을 더 통제한다.

## Form 클래스

모델이 객체의 구조를 적듯이, `Form`은 폼의 동작과 모양을 정한다. 폼 필드는 HTML `<input>`에 대응한다. `ModelForm`은 모델 필드를 `Form`을 거쳐 입력에 대응하며, 관리자 사이트가 이 위에 있다. 각 필드는 데이터를 다루고 제출 시 검증한다. 브라우저에서는 위젯으로 보이며, 필드마다 기본 위젯이 있고 바꿀 수 있다.

빈 폼을 보여 주는 일은 흔하다. 인스턴스화할 때 비워 두거나, 저장된 모델, 다른 출처, 이전 제출 값으로 채울 수 있다.

```python
from django import forms

class NameForm(forms.Form):
    your_name = forms.CharField(label="Your name", max_length=100)
```

`max_length`는 HTML `maxlength`와 서버 검증에 모두 쓰인다. `is_valid()`가 참이면 데이터가 `cleaned_data`에 들어간다. 렌더링 결과에 `<form>`과 제출 버튼은 들어 있지 않으므로 템플릿에서 직접 둔다.

```python
def get_name(request):
    if request.method == "POST":
        form = NameForm(request.POST)
        if form.is_valid():
            return HttpResponseRedirect("/thanks/")
    else:
        form = NameForm()
    return render(request, "name.html", {"form": form})
```

GET이면 빈 폼, POST이면 묶인(bound) 폼이다. 검증에 실패하면 같은 뷰가 오류와 함께 폼을 다시 보여 준다. POST 처리에 성공하면 리다이렉트한다.

템플릿에서는 `{{ form.as_p }}`, `{{ form.as_div }}` 등으로 그리거나, 필드마다 `{{ form.your_name }}`와 `{{ form.your_name.errors }}`를 직접 배치한다. 재사용 가능한 폼 조각 템플릿과 필드 그룹 템플릿도 문서가 다룬다.

묶이지 않은 폼은 사용자에게 처음 보여 줄 때, 묶인 폼은 제출 데이터를 검증할 때 쓴다.

## 검증

필드 검증, 필드 하나의 `clean_<fieldname>()`, 폼 전체의 `clean()` 순으로 이뤄진다. `ValidationError`를 올리면 오류가 폼에 붙는다. 모델 검증기와 폼 검증기를 같이 쓸 수 있다. 내장 검증기에는 이메일, URL, 정규식, 최대·최소 길이 등이 있다.

## ModelForm

모델에서 폼을 만든다.

```python
from django.forms import ModelForm
from .models import Article

class ArticleForm(ModelForm):
    class Meta:
        model = Article
        fields = ["headline", "content", "reporter"]
```

`fields` 또는 `exclude`로 필드를 고른다. `save()`는 인스턴스를 저장하고, `commit=False`면 저장 전에 객체를 고칠 수 있다. 다대다는 `save_m2m()`이 필요하다. 인스턴스를 넘기면 수정 폼이 된다. 관리자 사이트와 제네릭 편집 뷰가 ModelForm을 쓴다.

## 폼셋과 미디어

같은 폼을 여러 개 다룰 때 폼셋을 쓴다. `formset_factory`로 만들고, 관리 폼의 `TOTAL_FORMS` 등이 hidden으로 붙는다. 모델 폼셋은 `modelformset_factory`, 부모에 묶인 것은 `inlineformset_factory`다. 검증은 각 폼과 폼셋 `clean()`에서 한다.

위젯과 폼은 CSS·JavaScript를 `Media`로 선언할 수 있다. 템플릿에서 `{{ form.media }}`로 출력한다.

## 파일 업로드

폼에 `FileField` 또는 `ImageField`를 두고, HTML 폼에 `enctype="multipart/form-data"`를 넣으며, 뷰에서 `request.FILES`를 폼에 넘긴다. 모델의 `FileField`/`ImageField`는 업로드된 파일을 `MEDIA_ROOT` 아래에 저장한다. 여러 파일은 위젯의 `multiple`과 `request.FILES.getlist()`를 쓴다. 업로드 핸들러는 메모리에 둘지 임시 파일에 둘지 정한다. 큰 파일은 임시 파일로 간다.

## 튜토리얼의 최소 HTML 폼

튜토리얼 4편은 Django `Form` 클래스 없이 HTML 라디오 버튼으로 투표한다. `method="post"`, `{% csrf_token %}`, `request.POST["choice"]`를 쓰고, 선택이 없으면 오류와 함께 상세 화면을 다시 보여 준다. 상태를 바꾸는 폼은 POST를 쓰라고 한다.

## 이 노트에서 이어서 볼 노트

- 클래스 기반 편집 뷰: [09-views.md](09-views.md)
- CSRF: [19-security.md](19-security.md)

폼 필드 레퍼런스와 위젯 레퍼런스의 클래스별 인자, Form API의 메서드 전체, 폼셋의 JavaScript 추가 예 전체는 이 노트에서 펼치지 않았다.
