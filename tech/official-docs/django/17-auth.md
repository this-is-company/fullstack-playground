# 인증과 권한

확인일: 2027-01-02

공식 출처:

- https://docs.djangoproject.com/en/6.1/topics/auth/
- https://docs.djangoproject.com/en/6.1/topics/auth/default/
- https://docs.djangoproject.com/en/6.1/topics/auth/passwords/
- https://docs.djangoproject.com/en/6.1/intro/tutorial02/

Django 인증 시스템은 사용자 계정, 그룹, 권한, 쿠키 기반 사용자 세션을 다룬다. 인증은 사용자가 주장하는 사람인지 확인하고, 인가는 인증된 사용자가 무엇을 해도 되는지 정한다. 문서에서는 둘을 묶어 인증이라고 부르는 경우가 많다.

구성은 사용자, 예/아니오 권한, 그룹, 설정 가능한 비밀번호 해시, 로그인·접근 제한용 폼과 뷰, 갈아 끼울 수 있는 백엔드다. 비밀번호 강도 검사, 로그인 시도 제한, OAuth 같은 제3자 인증, 객체 단위 권한은 기본에 없고 서드파티 패키지를 보라고 한다.

## 설치

`startproject`의 기본 설정에 이미 들어 있다. `INSTALLED_APPS`의 `django.contrib.auth`와 `django.contrib.contenttypes`, `MIDDLEWARE`의 `SessionMiddleware`와 `AuthenticationMiddleware`다. contenttypes는 권한을 모델에 연결한다. `migrate`가 인증 테이블과, 설치된 앱 모델의 기본 권한을 만든다.

## User

기본 구현에서 사용자는 `User` 하나다. 슈퍼유저와 스태프는 다른 클래스가 아니라 속성이 다른 같은 사용자다. 기본 속성은 `username`, `password`, `email`, `first_name`, `last_name`이다.

```python
from django.contrib.auth.models import User
user = User.objects.create_user("john", "lennon@thebeatles.com", "johnpassword")
user.last_name = "Lennon"
user.save()
```

`create_user()`는 비밀번호를 해시해 저장한다. 슈퍼유저는 `createsuperuser` 또는 `create_superuser()`로 만든다. 비밀번호 변경은 `set_password()` 후 `save()`, 또는 `changepassword` 명령이다. 평문 비밀번호를 필드에 직접 넣지 않는다.

인증은 `authenticate(request, username=..., password=...)`다. 성공하면 사용자, 실패하면 `None`이다. 웹 요청에서는 `login(request, user)`가 세션에 사용자를 넣고, `logout(request)`가 세션을 비운다. `request.user`는 현재 사용자이며, 로그인하지 않았으면 `AnonymousUser`다. `user.is_authenticated`로 구분한다.

## 권한과 그룹

모델마다 기본 권한이 생긴다. 이름은 `app_label.action_modelname` 형식이다. 예: `polls.add_question`, `polls.change_question`, `polls.delete_question`, `polls.view_question`. `user.has_perm("polls.change_question")`로 확인한다. 그룹에 권한을 넣고 사용자를 그룹에 넣으면 여러 사용자에게 같은 권한을 준다. 권한은 요청 동안 캐시될 수 있다. 권한을 바꾼 뒤에는 다시 읽어야 할 수 있다. 사용자 정의 권한은 모델 `Meta.permissions`에 둔다.

관리자 사이트에 들어가려면 `is_staff`가 필요하다. 슈퍼유저는 모든 권한을 가진 것으로 본다.

## 웹에서 접근 제한

```python
from django.contrib.auth.decorators import login_required

@login_required
def my_view(request):
    ...
```

클래스 기반 뷰는 `LoginRequiredMixin`을 쓴다. 권한은 `permission_required` 또는 `PermissionRequiredMixin`이다. 로그인하지 않은 요청은 로그인 URL로 보낸다.

기본 인증 뷰는 로그인, 로그아웃, 비밀번호 변경·재설정이다. URLconf에 `django.contrib.auth.urls`를 include할 수 있다. 템플릿은 `auth` 앱의 템플릿을 덮어쓴다. 템플릿 컨텍스트의 `user`와 `perms`로 화면을 나눈다. 로그인·비밀번호 폼도 기본 구현이 제공한다.

관리자 사이트에서 사용자를 만들고 비밀번호를 바꿀 수 있다.

## 비밀번호

비밀번호는 해시로 저장한다. 기본 해셔와 검증 규칙은 비밀번호 관리 문서에 있다. `AUTH_PASSWORD_VALIDATORS`로 너무 짧거나 흔한 비밀번호 등을 막는다. 해시 알고리즘을 바꾸면 로그인할 때 더 강한 해시로 다시 저장할 수 있다.

## 사용자 모델 바꾸기

기본 `User`가 맞지 않으면 `AbstractUser`를 상속하거나 `AbstractBaseUser`로 새로 만든다. `AUTH_USER_MODEL`에 지정하고, 프로젝트 초기에 정한다. 다른 모델에서 사용자를 가리킬 때는 `settings.AUTH_USER_MODEL`을 쓴다.

## 이 노트에서 이어서 볼 노트

- 세션: [18-middleware-sessions-messages.md](18-middleware-sessions-messages.md)
- 관리자: [12-admin.md](12-admin.md)

인증 API 레퍼런스의 메서드 전체, 사용자 정의 백엔드 작성, 비밀번호 재설정 토큰의 내부, 원격 사용자 인증은 이 노트에서 펼치지 않았다.
