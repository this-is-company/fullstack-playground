# 캐시

확인일: 2027-01-02

공식 출처:

- https://docs.djangoproject.com/en/6.1/topics/cache/
- https://docs.djangoproject.com/en/6.1/topics/performance/
- https://docs.djangoproject.com/en/6.1/ref/django-admin/

동적 사이트는 요청마다 데이터베이스 조회, 템플릿 렌더링, 업무 로직을 다시 한다. 트래픽이 커지면 이 비용을 줄여야 한다. 캐시는 비싼 계산의 결과를 저장해 다음에 다시 계산하지 않게 하는 것이다. URL에 대해 캐시에 페이지가 있으면 돌려주고, 없으면 만들어 저장한 뒤 돌려준다.

Django 캐시는 사이트 전체, 특정 뷰, 만들기 어려운 조각처럼 단위를 고를 수 있다. Squid나 브라우저처럼 직접 통제하지 않는 하위 캐시에는 HTTP 헤더로 힌트를 줄 수 있다.

## 백엔드 설정

`CACHES`에 백엔드를 둔다. 기본 별칭은 `default`다.

- Memcached: `PyMemcacheCache` 또는 `PyLibMCCache`. 운영에서 널리 쓰는 메모리 캐시
- Redis: Django의 Redis 캐시 백엔드
- 데이터베이스: `DatabaseCache`. `createcachetable`로 테이블을 만든다
- 파일 시스템: `FileBasedCache`. `LOCATION`에 디렉터리
- 로컬 메모리: `LocMemCache`. 프로세스마다 따로라서 운영 다중 프로세스에는 맞지 않을 수 있다
- 더미: `DummyCache`. 개발 중 캐시를 끈 것처럼 동작

공통 인자로 `TIMEOUT`(초, 기본 300), `KEY_PREFIX`, `VERSION`, `OPTIONS`가 있다. 사용자 정의 백엔드도 지정할 수 있다.

## 사이트 전체와 뷰

사이트 전체 캐시는 `UpdateCacheMiddleware`와 `FetchFromCacheMiddleware`를 `MIDDLEWARE`에 넣는다. 캐시 문서는 update 미들웨어를 목록의 맨 앞에, fetch 미들웨어를 맨 뒤에 두라고 적는다. `CACHE_MIDDLEWARE_ALIAS`와 `CACHE_MIDDLEWARE_SECONDS`도 필요하다. 인증된 사용자마다 내용이 다르면 사이트 전체 캐시는 맞지 않을 수 있다.

뷰 단위는 `@cache_page(60 * 15)` 데코레이터다. URLconf에서 `cache_page`로 감쌀 수도 있다. 캐시 키는 URL 등에 따라 달라진다.

템플릿 조각은 `{% load cache %}` 후 `{% cache 500 sidebar request.user.username %}`처럼 쓴다. 조각마다 다른 키를 주는 변수를 넣는다.

## 저수준 API

```python
from django.core.cache import cache

cache.set("my_key", "hello", 30)
cache.get("my_key")
cache.delete("my_key")
```

`get_or_set`, `add`, `incr`, `decr`, `get_many`, `set_many`가 있다. 여러 캐시는 `caches["alias"]`로 고른다. 키 접두와 버전으로 한꺼번에 무효화하는 효과를 낼 수 있다. 키에 공백이나 제어 문자가 있으면 경고가 난다. 비동기 API는 `aget`, `aset` 등이다.

하위 캐시를 위해서는 `Vary` 헤더와 `cache_control`, `never_cache` 데코레이터를 쓴다. 미들웨어 순서에서 캐시와 `GZipMiddleware` 등의 위치가 결과에 영향을 준다.

## 성능 문서가 캐시와 함께 말하는 것

무엇을 최적화하는지 먼저 정하고, 측정한 뒤 고친다. 처음부터 데이터베이스가 잘하는 집계와 필터를 Python으로 가져오지 않는다. `cached_property`는 인스턴스에서 비싼 계산을 한 번만 한다. QuerySet의 게으름을 이해하고, `select_related`/`prefetch_related`로 조회 횟수를 줄인다. 연결 유지(`CONN_MAX_AGE`), 세션 엔진, 정적 파일, 캐시된 템플릿 로더도 성능 문서의 항목이다.

## 이 노트에서 이어서 볼 노트

- 배포 점검표의 `CACHES`: [22-deployment.md](22-deployment.md)
- QuerySet 최적화: [06-queries.md](06-queries.md)

캐시 백엔드별 `OPTIONS` 전체, 키 변환 함수의 세부, 성능 문서가 가리키는 외부 도구 목록은 이 노트에서 펼치지 않았다.
