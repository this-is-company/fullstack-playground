# 보안

확인일: 2027-01-02

공식 출처:

- https://docs.djangoproject.com/en/6.1/topics/security/
- https://docs.djangoproject.com/en/6.1/ref/csrf/
- https://docs.djangoproject.com/en/6.1/ref/clickjacking/
- https://docs.djangoproject.com/en/6.1/ref/middleware/
- https://docs.djangoproject.com/en/6.1/howto/deployment/checklist/
- https://docs.djangoproject.com/en/6.1/intro/tutorial04/

이 문서는 Django 보안 기능의 개요와 사이트 보안 조언이다. 실제 운영을 염두에 둔 기본값이며, 모든 경우에 최선은 아니다. 웹 보안은 여러 층이 필요하다. 한 공격만 막아도 전체가 안전해지지 않고, 한 약점이 곧 전체 붕괴도 아니다.

## 사용자 입력

웹 보안의 기본은 사용자가 통제하는 데이터를 믿지 않는 것이다. 쓰기 전에 검증한다. Django에서는 폼 검증을 쓴다.

## XSS

교차 사이트 스크립팅은 악성 스크립트가 다른 사용자 브라우저에서 실행되는 공격이다. 데이터베이스에 저장된 뒤 다른 사용자에게 보이거나, 링크를 누르게 해 실행되게 할 수 있다. 쿠키나 웹 서비스 등 신뢰하지 않는 출처도 해당한다.

Django 템플릿은 위험한 HTML 문자를 자동으로 이스케이프한다. 다만 한계가 있다. `<style class={{ var }}>`처럼 따옴표 없이 속성을 두면, 값이 `class1 onmouseover=...`일 때 브라우저 해석이 달라질 수 있다. `<style class="{{ var }}">`처럼 템플릿이 따옴표를 직접 둔다. 사용자 정의 태그의 `is_safe`, `safe` 필터, `mark_safe`, 자동 이스케이프 해제는 특히 조심한다. HTML이 아닌 출력에는 이스케이프 대상이 다르다. 데이터베이스에 HTML을 저장해 다시 보여 줄 때도, 사용자 입력은 신뢰 출처가 아니므로 입력과 출력에서 검사한다.

## CSRF

CSRF는 다른 사용자의 인증 정보로, 그 사용자가 모르게 동작을 실행하게 하는 공격이다. Django는 대부분의 CSRF를 막는 기본 보호가 있다. 전역 또는 특정 뷰에서 끌 수는 있지만, 무엇을 하는지 알 때만 끈다. 통제하지 않는 서브도메인이 있으면 한계가 있다.

보호는 POST마다 비밀 값을 확인한다. 비밀은 사용자 쿠키와 연결된다. 내부 URL로 가는 POST 폼에는 `{% csrf_token %}`를 넣는다. 튜토리얼 4편의 투표 폼이 그 예다. HTTPS에서는 `CsrfViewMiddleware`가 Referer가 같은 출처인지 본다. HTTPS가 가능하면 HTTP를 HTTPS로 보내고 HSTS를 쓴다. `csrf_exempt`는 꼭 필요할 때만 쓴다. AJAX는 CSRF 쿠키의 토큰을 헤더에 실어 보내는 방법을 CSRF 문서가 안내한다.

## SQL 주입

QuerySet은 쿼리 파라미터화로 SQL 주입을 막는다. SQL과 파라미터가 분리되고, 파라미터는 데이터베이스 드라이버가 이스케이프한다. 원시 쿼리, `extra()`, `RawSQL`은 아껴 쓰고, 사용자가 통제하는 값은 항상 파라미터로 넘긴다.

## 클릭재킹

악성 사이트가 다른 사이트를 프레임에 넣어 의도하지 않은 동작을 누르게 하는 공격이다. `XFrameOptionsMiddleware`가 지원 브라우저에서 프레임 렌더링을 막을 수 있다. 뷰마다 끄거나 헤더 값을 바꿀 수 있다. 제3자 프레임이 필요 없는 사이트에는 미들웨어를 강하게 권한다. 기본 `X-Frame-Options`는 `DENY`다.

## HTTPS와 호스트

HTTPS 없이 배포하면 네트워크의 공격자가 인증 정보 등을 엿볼 수 있다. 운영에서는 `SECURE_SSL_REDIRECT`, `SESSION_COOKIE_SECURE`, `CSRF_COOKIE_SECURE`, HSTS 설정을 검토한다. `DEBUG = False`일 때 `ALLOWED_HOSTS`가 필요하다. 일부 CSRF와 Host 헤더 공격을 막기 위해서다. 와일드카드를 쓰면 Host를 직접 검증해야 한다. 앞단 웹 서버도 모르는 호스트를 Django에 넘기지 않게 하는 편이 낫다.

## 기타 개요 항목

보안 개요는 추가로 Host 헤더 검증, 세션 보안, 사용자 업로드 파일, 비밀 키 관리, 보안 미들웨어의 헤더(`SECURE_CONTENT_TYPE_NOSNIFF`, `SECURE_REFERRER_POLICY` 등), Content Security Policy를 다룬다. 배포 전에는 [22-deployment.md](22-deployment.md)의 점검표를 본다.

## 이 노트에서 이어서 볼 노트

- 폼의 CSRF 토큰: [11-forms.md](11-forms.md)
- 배포 설정: [22-deployment.md](22-deployment.md)

공개된 보안 이슈 목록, CSRF 레퍼런스의 설정·데코레이터 전체, CSP 지시어 표, 암호학적 서명 API는 이 노트에서 펼치지 않았다.
