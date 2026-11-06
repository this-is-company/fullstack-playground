# Swagger에 스키마 사용 API와 이동 링크 넣기

Swagger UI 소스를 고치는 작업이 아니다. springdoc이 만든 OpenAPI 문서에 설명 문장을 덧붙인다. 화면은 그 설명을 그대로 보여 준다.

이 프로젝트에서는 `OpenApiConfig`의 `OpenApiCustomizer`가 그 일을 한다. 다른 Spring 프로젝트로 옮길 때도 같은 빈 하나만 추가하면 된다.

필요한 의존성:

```kotlin
implementation("org.springdoc:springdoc-openapi-starter-webmvc-ui:2.6.0")
```

## 어디에 글이 붙나

| 화면 | OpenAPI 필드 | 붙는 문장 |
| --- | --- | --- |
| 아래 Schemas에서 그 스키마를 펼친 설명 | `components.schemas.{이름}.description` | `사용 API: GET /api/products/{id} (404)` |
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

- `GET /api/products/{id}`의 404 본문이 `ErrorEnvelope`이면, `ErrorEnvelope` 설명에 `사용 API: GET /api/products/{id} (404)`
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

응답 라벨만 상태 코드를 붙인다. 요청은 `POST /api/products`, 응답은 `GET /api/products/{id} (404)`다.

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
- 응답 링크: `paths./api/products/{id}.get.responses.404.description`

링크 문장은 `Response 스키마: [ErrorEnvelope](#model-ErrorEnvelope)` 형식이다.
