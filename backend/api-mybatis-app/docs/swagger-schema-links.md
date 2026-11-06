# Swagger에 스키마 링크와 오류 코드 넣기

Swagger UI 소스를 고치는 작업이 아니다. springdoc이 만든 OpenAPI 문서에 설명 문장을 덧붙인다. 화면은 그 설명을 그대로 보여 준다.

이 프로젝트에서는 `OpenApiConfig`의 `OpenApiCustomizer`가 그 일을 한다. 다른 Spring 프로젝트로 옮길 때도 같은 빈 하나만 추가하면 된다.

필요한 의존성:

```kotlin
implementation("org.springdoc:springdoc-openapi-starter-webmvc-ui:2.6.0")
```

## 어디에 글이 붙나

| 화면 | OpenAPI 필드 | 붙는 문장 |
| --- | --- | --- |
| 아래 Schemas에서 그 스키마를 펼친 설명 | `components.schemas.{이름}.description` | `사용 API: GET /api/products/{id} (400)` |
| 위쪽 API의 Request 설명 | `paths.{path}.{method}.requestBody.description` | `Request 스키마: [ProductRequest](#model-ProductRequest)` |
| 위쪽 API의 Response 설명 | `paths.{path}.{method}.responses.{코드}.description` | `Response 스키마: [ErrorEnvelope](#model-ErrorEnvelope)` |

링크의 `#model-스키마이름`은 Swagger UI가 아래 Schemas 앵커로 쓰는 형식이다. 이름에 공백이 있으면 `-`로 바꾼다. 클릭해서 이동하려면 다음 설정이 켜져 있어야 한다.

```yaml
springdoc:
  swagger-ui:
    deep-linking: true
```

## 사용 API를 붙이는 규칙

요청 본문 또는 응답 본문으로 **직접** 참조된 스키마에만 붙인다.

붙이는 예:

- `GET /api/products/{id}`의 400 본문이 `ErrorEnvelope`이면, `ErrorEnvelope` 설명에 `사용 API: GET /api/products/{id} (400)`
- `POST /api/products`의 요청 본문이 `ProductRequest`이면, `ProductRequest` 설명에 `사용 API: POST /api/products`

붙이지 않는 예:

- `ErrorEnvelope.error`가 `ApiError`를 가리키면 `ApiError`에는 사용 API를 넣지 않는다.
- `ProductListEnvelope.data` 항목이 `ProductResponse`이면 `ProductResponse`에도 넣지 않는다. 다른 API의 응답 본문으로 직접 쓰여도, 어디선가 하위 컴포넌트로 참조되면 빼는 쪽이 이 프로젝트의 규칙이다.

필드의 설명(`properties.*.description`)에는 넣지 않는다. 스키마 설명에만 넣으면, 그 스키마를 펼친 곳에만 나온다.

## 가져갈 코드

`@Configuration`에 아래 빈을 둔다. 클래스 이름과 패키지는 프로젝트에 맞게 바꾸면 된다.

```java
@Bean
OpenApiCustomizer schemaDocs() {
    return openApi -> {
        annotateSchemaUsage(openApi);
        addSchemaJumpLinks(openApi);
    };
}
```

### 1. 스키마 설명에 사용 API

```java
static void annotateSchemaUsage(OpenAPI openApi) {
    if (openApi.getPaths() == null || openApi.getComponents() == null
            || openApi.getComponents().getSchemas() == null) {
        return;
    }
    Map<String, Set<String>> usedBy = new LinkedHashMap<>();
    openApi.getPaths().forEach((path, item) ->
            item.readOperationsMap().forEach((method, operation) -> {
                String label = method.name() + " " + path;
                collectFromOperation(operation, usedBy, label);
            }));
    // 하위 컴포넌트는 사용 API 대상에서 뺀다.
    usedBy.keySet().removeAll(nestedComponentNames(openApi));
    usedBy.forEach((name, apis) -> {
        Schema<?> schema = openApi.getComponents().getSchemas().get(name);
        if (schema == null || apis.isEmpty()) {
            return;
        }
        String line = "사용 API: " + String.join(", ", apis);
        String desc = schema.getDescription();
        if (desc == null || desc.isBlank()) {
            schema.setDescription(line);
        } else if (!desc.contains("사용 API:")) {
            schema.setDescription(desc + "\n\n" + line);
        }
    });
}

private static void collectFromOperation(Operation operation, Map<String, Set<String>> usedBy, String label) {
    if (operation.getRequestBody() != null) {
        collectFromContent(operation.getRequestBody().getContent(), usedBy, label);
    }
    if (operation.getResponses() == null) {
        return;
    }
    operation.getResponses().forEach((code, response) ->
            collectFromContent(response.getContent(), usedBy, label + " (" + code + ")"));
}

private static void collectFromContent(Content content, Map<String, Set<String>> usedBy, String label) {
    if (content == null) {
        return;
    }
    content.values().forEach(media -> collectDirectRefs(media.getSchema(), usedBy, label));
}

/** 본문 스키마의 $ref만 기록한다. 그 스키마 속성 안의 $ref는 따라가지 않는다. */
private static void collectDirectRefs(Schema<?> schema, Map<String, Set<String>> usedBy, String label) {
    if (schema == null) {
        return;
    }
    if (schema.get$ref() != null) {
        usedBy.computeIfAbsent(refName(schema.get$ref()), key -> new LinkedHashSet<>()).add(label);
        return;
    }
    if (schema.getItems() != null) {
        collectDirectRefs(schema.getItems(), usedBy, label);
    }
    if (schema.getAllOf() != null) {
        schema.getAllOf().forEach(inner -> collectDirectRefs(inner, usedBy, label));
    }
    if (schema.getAnyOf() != null) {
        schema.getAnyOf().forEach(inner -> collectDirectRefs(inner, usedBy, label));
    }
    if (schema.getOneOf() != null) {
        schema.getOneOf().forEach(inner -> collectDirectRefs(inner, usedBy, label));
    }
}

/** 다른 스키마의 속성이나 배열 원소로 참조된 컴포넌트. */
private static Set<String> nestedComponentNames(OpenAPI openApi) {
    Set<String> nested = new LinkedHashSet<>();
    openApi.getComponents().getSchemas().values().forEach(schema -> collectNestedRefs(schema, nested));
    return nested;
}

private static void collectNestedRefs(Schema<?> schema, Set<String> nested) {
    if (schema == null) {
        return;
    }
    if (schema.get$ref() != null) {
        nested.add(refName(schema.get$ref()));
        return;
    }
    if (schema.getProperties() != null) {
        schema.getProperties().values().forEach(prop -> collectNestedRefs((Schema<?>) prop, nested));
    }
    if (schema.getItems() != null) {
        collectNestedRefs(schema.getItems(), nested);
    }
    if (schema.getAdditionalProperties() instanceof Schema<?> extra) {
        collectNestedRefs(extra, nested);
    }
    if (schema.getAllOf() != null) {
        schema.getAllOf().forEach(inner -> collectNestedRefs(inner, nested));
    }
    if (schema.getAnyOf() != null) {
        schema.getAnyOf().forEach(inner -> collectNestedRefs(inner, nested));
    }
    if (schema.getOneOf() != null) {
        schema.getOneOf().forEach(inner -> collectNestedRefs(inner, nested));
    }
}
```

응답 라벨만 상태 코드를 붙인다. 요청은 `POST /api/products`, 응답은 `GET /api/products/{id} (400)`다.

### 2. API의 Request / Response에 스키마 링크

```java
static void addSchemaJumpLinks(OpenAPI openApi) {
    if (openApi.getPaths() == null) {
        return;
    }
    openApi.getPaths().values().forEach(item ->
            item.readOperations().forEach(OpenApiConfig::addLinksToOperation));
}

private static void addLinksToOperation(Operation operation) {
    RequestBody body = operation.getRequestBody();
    if (body != null && body.getContent() != null) {
        body.getContent().values().forEach(media -> {
            String name = topRefName(media.getSchema());
            if (name != null) {
                appendDesc(body::getDescription, body::setDescription,
                        "Request 스키마: " + schemaMarkdownLink(name));
            }
        });
    }
    if (operation.getResponses() == null) {
        return;
    }
    operation.getResponses().forEach((code, response) -> {
        if (response.getContent() == null) {
            return;
        }
        response.getContent().values().forEach(media -> {
            String name = topRefName(media.getSchema());
            if (name != null) {
                appendDesc(response::getDescription, response::setDescription,
                        "Response 스키마: " + schemaMarkdownLink(name));
            }
        });
    });
}

private static String topRefName(Schema<?> schema) {
    if (schema == null) {
        return null;
    }
    if (schema.get$ref() != null) {
        return refName(schema.get$ref());
    }
    if (schema.getItems() != null && schema.getItems().get$ref() != null) {
        return refName(schema.getItems().get$ref());
    }
    return null;
}

private static String schemaMarkdownLink(String name) {
    return "[" + name + "](#model-" + name.replace(" ", "-") + ")";
}

private static void appendDesc(Supplier<String> get, Consumer<String> set, String line) {
    String current = get.get();
    if (current != null && current.contains(line)) {
        return;
    }
    set.accept(current == null || current.isBlank() ? line : current + "\n\n" + line);
}

private static String refName(String ref) {
    return ref.substring(ref.lastIndexOf('/') + 1);
}
```

`#/components/schemas/ErrorEnvelope`에서 마지막 조각 `ErrorEnvelope`만 링크 텍스트로 쓴다. 본문이 배열이면 원소의 `$ref`를 링크 대상으로 쓴다.

## Spring이 아닌 경우

같은 문장을 OpenAPI JSON에 직접 쓰면 된다. Swagger UI는 설명을 마크다운으로 그린다.

- 스키마 사용 API: `components.schemas.ErrorEnvelope.description`
- 요청 링크: `paths./api/products.post.requestBody.description`
- 응답 링크: `paths./api/products/{id}.get.responses.400.description`

링크 문장은 `Response 스키마: [ErrorEnvelope](#model-ErrorEnvelope)` 형식이다.

## 오류 코드

오류는 두 종류다. 공통 오류는 문서 맨 위에만 두고, 컨트롤러에 적은 오류만 그 API 아래에 둔다.

springdoc은 `@RestControllerAdvice`의 예외 응답을 모든 API에 붙인다. 그걸 끄지 않으면 404, 405, 415, 500이 메서드마다 나온다.

```yaml
springdoc:
  override-with-generic-response: false
```

### 공통 오류

주소 없음, 메서드 불일치, Content-Type 불일치, 처리하지 않은 예외는 코드와 메시지가 고정이다. `ApiExceptionHandler`가 이 값을 내려주고, Swagger에는 `info.description`으로만 적는다. 각 API의 Responses에는 넣지 않는다.

| HTTP | status | code | message |
| --- | --- | --- | --- |
| 404 | `BUSINESS_ERROR` | `NOT_FOUND` | 요청한 주소를 찾을 수 없습니다 |
| 405 | `BUSINESS_ERROR` | `METHOD_NOT_ALLOWED` | 허용되지 않은 메서드입니다 |
| 415 | `BUSINESS_ERROR` | `UNSUPPORTED_MEDIA_TYPE` | 지원하지 않는 Content-Type입니다 |
| 500 | `SERVER_ERROR` | `INTERNAL_ERROR` | 내부 오류가 발생했습니다 |

이 404는 요청 주소가 없을 때다. 상품이 없는 것처럼 컨트롤러 안에서 내는 오류는 400이나 500이다.

```java
.info.description("""
        공통 오류. 개별 API에는 넣지 않는다.
        - 404 NOT_FOUND: 요청한 주소를 찾을 수 없습니다
        - 405 METHOD_NOT_ALLOWED: 허용되지 않은 메서드입니다
        - 415 UNSUPPORTED_MEDIA_TYPE: 지원하지 않는 Content-Type입니다
        - 500 INTERNAL_ERROR: 내부 오류가 발생했습니다""")
```

### 컨트롤러에 적는 오류

메서드에 `@ApiErrorCode`를 단다. 여러 개 달 수 있다. `OperationCustomizer`가 이 어노테이션만 읽어 그 API의 응답으로 올린다. 같은 HTTP 상태의 코드가 여러 개면 응답은 하나이고, example은 코드마다 하나씩이다.

```java
@ApiErrorCode(status = 400, code = "PRODUCT_NOT_FOUND", message = "상품이 없습니다")
@ApiErrorCode(status = 400, code = "PRODUCT_INACTIVE", message = "판매 중지된 상품입니다")
@GetMapping("/{id}")
public ProductResponse get(@PathVariable Long id) { ... }
```

화면에는 이 메서드 아래 400 응답으로 두 줄이 나온다.

```text
PRODUCT_NOT_FOUND: 상품이 없습니다
PRODUCT_INACTIVE: 판매 중지된 상품입니다
```

예시 JSON은 `ErrorEnvelope` 모양이다.

```json
{
  "status": "BUSINESS_ERROR",
  "data": null,
  "error": { "code": "PRODUCT_NOT_FOUND", "message": "상품이 없습니다" }
}
```

500으로 선언하면 `status`는 `SERVER_ERROR`다.

어노테이션은 문서용이다. 실제 본문의 `error.code`는 던진 예외가 정한다. 선언한 코드와 같은 값을 던진다.

```java
throw BusinessException.badRequest("PRODUCT_NOT_FOUND", "상품이 없습니다");
```

4xx는 `BUSINESS_ERROR`, 5xx는 `SERVER_ERROR`다. 선언하지 않은 예외는 공통 500인 `INTERNAL_ERROR`로 나간다.

어노테이션은 반복 가능하다. `@Repeatable` 컨테이너도 함께 둔다.

```java
@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
@Repeatable(ApiErrorCodes.class)
public @interface ApiErrorCode {
    int status() default 400;
    String code();
    String message();
}

@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
public @interface ApiErrorCodes {
    ApiErrorCode[] value();
}
```

`OperationCustomizer`는 메서드의 어노테이션을 상태 코드별로 모아 `responses.{코드}`에 넣는다. 스키마는 `ErrorEnvelope`를 가리킨다.

```java
@Component
public class ApiErrorOperationCustomizer implements OperationCustomizer {

    @Override
    public Operation customize(Operation operation, HandlerMethod handlerMethod) {
        Set<ApiErrorCode> errors = AnnotatedElementUtils.getMergedRepeatableAnnotations(
                handlerMethod.getMethod(), ApiErrorCode.class);
        if (errors.isEmpty()) {
            return operation;
        }
        if (operation.getResponses() == null) {
            operation.setResponses(new ApiResponses());
        }
        Map<Integer, List<ApiErrorCode>> byStatus = new TreeMap<>();
        for (ApiErrorCode error : errors) {
            byStatus.computeIfAbsent(error.status(), key -> new ArrayList<>()).add(error);
        }
        byStatus.forEach((status, group) ->
                operation.getResponses().addApiResponse(String.valueOf(status), response(status, group)));
        return operation;
    }
}
```

`response`는 설명에 `코드: 메시지`를 한 줄씩 넣고, `examples.{코드}`에 봉투 JSON을 넣는다. 이 응답도 본문 스키마 `$ref`이므로 앞의 사용 API 규칙과 스키마 링크가 그대로 적용된다.
