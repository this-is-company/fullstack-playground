# 미들웨어, 세션, 메시지

확인일: 2027-01-02

공식 출처:

- https://docs.djangoproject.com/en/6.1/topics/http/middleware/
- https://docs.djangoproject.com/en/6.1/ref/middleware/
- https://docs.djangoproject.com/en/6.1/topics/http/sessions/
- https://docs.djangoproject.com/en/6.1/ref/contrib/messages/

## 미들웨어

미들웨어는 요청/응답 처리에 끼워 넣는 훅이다. 입력이나 출력을 전역으로 바꾸는 가벼운 플러그인이다. 예를 들어 `AuthenticationMiddleware`는 세션을 써서 요청에 사용자를 붙인다.

미들웨어 팩토리는 `get_response`를 받아 미들웨어를 돌려준다. 미들웨어는 요청을 받아 응답을 돌려준다.

```python
def simple_middleware(get_response):
    def middleware(request):
        response = get_response(request)
        return response
    return middleware
```

클래스도 쓸 수 있다. `__init__(self, get_response)`에서 한 번 준비하고, `__call__(self, request)`에서 요청을 처리한다. `MIDDLEWARE` 목록에 점 경로를 넣어 켠다. 목록 순서가 층 순서다. 요청은 위에서 아래로, 응답은 아래에서 위로 지난다. 보안 미들웨어와 세션 미들웨어의 순서가 중요하다.

다른 훅으로 `process_view()`, `process_exception()`, `process_template_response()`가 있다. 스트리밍 응답과 비동기 미들웨어도 문서가 다룬다. 쓰지 않을 미들웨어는 목록에서 빼거나, 해당 미들웨어가 안내하는 방식으로 끈다.

내장 미들웨어에는 Security, Session, Common, Csrf, Authentication, Message, Clickjacking, Locale 등이 있다. 각 클래스의 설정은 미들웨어 레퍼런스에 있다.

## 세션

세션은 방문자별로 임의의 데이터를 저장하고 꺼낸다. 데이터는 서버에 두고, 쿠키에는 세션 ID만 담는다. 쿠키 기반 백엔드를 쓰면 데이터가 쿠키에 들어간다.

`startproject` 기본값은 `SessionMiddleware`를 켠다. 세션이 필요 없으면 미들웨어와 `django.contrib.sessions`를 빼 오버헤드를 줄일 수 있다.

기본 저장은 데이터베이스 모델 `django.contrib.sessions.models.Session`이다. 쓰려면 `django.contrib.sessions`가 `INSTALLED_APPS`에 있어야 하고 `migrate`가 필요하다. 캐시, 캐시+데이터베이스, 파일, 서명 쿠키 엔진도 있다. `SESSION_ENGINE`으로 고른다.

뷰에서는 `request.session`을 사전처럼 쓴다.

```python
request.session["fav_color"] = "blue"
color = request.session.get("fav_color")
```

키는 문자열이다. 밑줄로 시작하는 키는 Django가 예약한다. 세션에 넣는 값은 직렬화할 수 있어야 한다. 기본 직렬화는 JSON이다. `request.session['foo']['bar'] = 'baz'`처럼 중첩 값을 바꾸면 세션이 수정된 것으로 표시되지 않을 수 있다. 세션 객체 자체를 다시 대입하거나 `modified = True`로 표시한다.

브라우저를 닫으면 끝나는 세션과, `SESSION_COOKIE_AGE` 동안 남는 지속 세션이 있다. `SESSION_EXPIRE_AT_BROWSER_CLOSE`, `SESSION_COOKIE_SECURE`, `SESSION_COOKIE_HTTPONLY`, `SESSION_COOKIE_SAMESITE`가 보안에 닿는다. 오래된 세션은 `clearsessions`로 지운다. 테스트에서는 쿠키를 쓸 수 있는지 확인하는 방법이 문서에 있다.

## 메시지

폼 처리 뒤 한 번만 보여 줄 알림(플래시 메시지)을 다음 요청까지 잠시 보관한다. 쿠키 또는 세션 기반이며, 익명 사용자와 로그인한 사용자 모두 쓸 수 있다. 각 메시지에는 `info`, `warning`, `error` 같은 수준이 있다.

기본 설정에 `django.contrib.messages`, `SessionMiddleware`, `MessageMiddleware`, 템플릿 컨텍스트 프로세서 `messages`가 들어 있다. 기본 저장이 세션이므로 `SessionMiddleware`가 `MessageMiddleware`보다 앞에 있어야 한다.

```python
from django.contrib import messages

messages.success(request, "저장했습니다.")
```

템플릿에서는 `messages`를 반복해 표시한다. 수준별로 CSS 클래스를 나눌 수 있다. 저장 백엔드는 세션, 쿠키, 폴백이 있다. 메시지 태그는 `MESSAGE_TAGS`로 바꿀 수 있다.

## 이 노트에서 이어서 볼 노트

- 인증: [17-auth.md](17-auth.md)
- 보안 미들웨어: [19-security.md](19-security.md)

내장 미들웨어 클래스의 설정 표 전체, 세션 엔진의 내부 API와 `SessionStore` 확장, 메시지 저장 클래스의 메서드 표는 이 노트에서 펼치지 않았다.
