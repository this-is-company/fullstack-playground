# 관리자 사이트

확인일: 2027-01-02

공식 출처:

- https://docs.djangoproject.com/en/6.1/ref/contrib/admin/
- https://docs.djangoproject.com/en/6.1/intro/tutorial02/
- https://docs.djangoproject.com/en/6.1/intro/tutorial07/
- https://docs.djangoproject.com/en/6.1/ref/contrib/admin/actions/
- https://docs.djangoproject.com/en/6.1/faq/admin/

자동 관리자 인터페이스는 모델 메타데이터를 읽어, 신뢰하는 사용자가 사이트 내용을 관리하는 모델 중심 화면을 만든다. 권장 용도는 조직 내부 관리 도구다. 사이트 전체를 관리자 위에 짓는 용도가 아니다. 과정 중심의 화면이 필요하면 직접 뷰를 쓰는 편이 맞다. 직원이나 고객이 내용을 추가·변경·삭제하는 화면을 매번 만드는 일은 지루해서 Django가 자동화한다. 방문자가 아니라 사이트 관리자를 위한 화면이다.

## 켜기

`startproject`의 기본 설정에 관리자가 켜져 있다. 기본 템플릿을 안 쓰면 `django.contrib.admin`과 의존 앱 auth, contenttypes, messages, sessions를 `INSTALLED_APPS`에 넣고, `DjangoTemplates`의 컨텍스트 프로세서와 세션·인증·메시지 미들웨어를 맞춘 뒤, URLconf에 `admin.site.urls`를 연결한다.

슈퍼유저를 만든다.

```bash
python manage.py createsuperuser
```

`/admin/`에서 로그인한다. `LANGUAGE_CODE`를 주면 로그인 화면이 그 언어로 나올 수 있다. 기본으로 보이는 그룹과 사용자는 `django.contrib.auth`가 제공한다.

## 모델 등록

```python
from django.contrib import admin
from .models import Question

admin.site.register(Question)
```

등록해야 인덱스에 나온다. 변경 목록, 편집 폼, 저장, 삭제 확인, History가 따라온다. 폼은 모델에서 만들어지고, 필드 타입에 맞는 위젯이 붙는다. `DateTimeField`에는 Today, Now 바로가기가 있다. 표시 시각이 만든 시각과 다르면 `TIME_ZONE`을 확인한다. `ModelAdmin`을 두 번째 인자로 넘기거나 `@admin.register(Question)`를 쓴다. 앱의 `admin.py`는 관리자가 자동으로 찾는다.

## 폼과 관련 객체

```python
class QuestionAdmin(admin.ModelAdmin):
    fields = ["pub_date", "question_text"]

admin.site.register(Question, QuestionAdmin)
```

필드가 많으면 `fieldsets`로 묶는다. 각 튜플의 첫 요소는 묶음 제목이다.

`Choice`를 따로 등록하면 ForeignKey가 `<select>`가 되고, 옆에 관련 객체를 추가하는 버튼이 생긴다. 질문을 만들 때 선택지를 같이 넣으려면 인라인을 쓴다.

```python
class ChoiceInline(admin.TabularInline):
    model = Choice
    extra = 3

class QuestionAdmin(admin.ModelAdmin):
    fieldsets = [
        (None, {"fields": ["question_text"]}),
        ("Date information", {"fields": ["pub_date"], "classes": ["collapse"]}),
    ]
    inlines = [ChoiceInline]
```

`StackedInline`은 필드를 쌓고, `TabularInline`은 표로 보여 주며 Delete 열이 있다. `extra`는 빈 칸의 기본 개수다.

## 변경 목록

기본 목록은 각 객체의 문자열 표현만 보여 준다. `list_display`에 필드와 메서드 이름을 넣으면 열이 된다. 필드 열은 머리글로 정렬할 수 있다. 임의 메서드는 기본적으로 정렬되지 않는다. `@admin.display(boolean=True, ordering="pub_date", description="Published recently?")`로 불리언 아이콘, 정렬, 열 이름을 줄 수 있다.

`list_filter = ["pub_date"]`는 옆 필터를 만든다. `DateTimeField`면 Any date, Today, Past 7 days 등이 나온다. `search_fields = ["question_text"]`는 검색 상자를 만든다. 검색은 `LIKE`라서 필드 수를 적당히 둔다. 목록은 기본으로 쪽당 100개씩 나눈다. `list_per_page`, `date_hierarchy`도 목록을 다듬는다.

## 모양과 템플릿

관리자 화면도 Django 템플릿이다. 프로젝트 `templates/admin/base_site.html`로 사이트 제목을 바꿀 수 있다. `site_header`, `site_title`, `index_title`을 `AdminSite`에 둘 수도 있다. 앱·모델별 템플릿을 덮어쓸 수 있고, 덮어쓰기와 교체는 다르다. 루트와 로그인 템플릿, 테마, `extrabody` 블록도 문서가 다룬다.

## AdminSite, 액션, 기록

기본 인스턴스는 `admin.site`다. `AdminSite`를 상속해 로그인 조건이나 URL을 바꾸고, 한 URLconf에 관리자 사이트를 여러 개 둘 수 있다. 관리자에 사용자 정의 뷰를 더하거나 비밀번호 재설정을 붙일 수 있다.

액션은 목록에서 여러 객체를 골라 한 번에 처리한다. 기본 액션은 삭제다. 함수를 만들고 `@admin.action(description="...")`로 등록한 뒤 `ModelAdmin.actions`에 넣는다. 권한을 검사하고, 끝나면 메시지를 보여 주는 흐름이 문서 예다.

관리자에서 바꾼 내용은 `LogEntry`에 남는다. History 화면이 그 기록이다. 관리자 URL은 `admin:app_model_change` 같은 이름으로 역해석한다. `staff_member_required`는 스태프만 뷰에 들어오게 한다.

6.1에서는 이미 로그인한 사용자가 관리자 로그인 화면에 오면, `next`가 있으면 그 주소로 간다.

## 이 노트에서 이어서 볼 노트

- 튜토리얼 7편: [13-tutorial.md](13-tutorial.md)
- 인증: [17-auth.md](17-auth.md)

`ModelAdmin` 옵션과 메서드의 전체 목록, 인라인 옵션 전체, 같은 부모를 두 번 가리키는 ForeignKey, 다대다 중간 모델, 제네릭 관계 인라인, 관리자 문서 생성기, FAQ Admin의 나머지 질문은 이 노트에서 펼치지 않았다.
