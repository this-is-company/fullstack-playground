package com.example.demo.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.Operation;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.media.Content;
import io.swagger.v3.oas.models.media.Schema;
import io.swagger.v3.oas.models.parameters.RequestBody;
import org.springdoc.core.customizers.OpenApiCustomizer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.Map;
import java.util.Set;
import java.util.function.Consumer;
import java.util.function.Supplier;

@Configuration
public class OpenApiConfig {

    @Bean
    OpenAPI openApi() {
        return new OpenAPI().info(new Info()
                .title("api-mybatis-app")
                .description("MyBatis 조회 + 공통 응답 { status, data, error }")
                .version("1.0.0"));
    }

    @Bean
    OpenApiCustomizer schemaDocs() {
        return openApi -> {
            annotateSchemaUsage(openApi);
            addSchemaJumpLinks(openApi);
            sortSchemas(openApi);
        };
    }

    /**
     * 요청/응답 본문으로 직접 쓰인 스키마에만 사용 API 를 붙인다.
     * 다른 스키마 속성으로 들어가는 하위 컴포넌트에는 붙이지 않는다.
     */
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

    private static void collectFromOperation(
            Operation operation,
            Map<String, Set<String>> usedBy,
            String label
    ) {
        collectFromRequest(operation.getRequestBody(), usedBy, label);
        if (operation.getResponses() == null) {
            return;
        }
        operation.getResponses().forEach((code, response) ->
                collectFromContent(response.getContent(), usedBy, label + " (" + code + ")"));
    }

    private static void collectFromRequest(
            RequestBody body,
            Map<String, Set<String>> usedBy,
            String label
    ) {
        if (body != null) {
            collectFromContent(body.getContent(), usedBy, label);
        }
    }

    private static void collectFromContent(Content content, Map<String, Set<String>> usedBy, String label) {
        if (content == null) {
            return;
        }
        content.values().forEach(media -> collectDirectRefs(media.getSchema(), usedBy, label));
    }

    /** 다른 스키마의 속성·원소로 참조된 컴포넌트 이름. */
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

    /** 본문 스키마의 $ref 만 기록한다. properties 안의 중첩 $ref 는 따라가지 않는다. */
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

    private static String refName(String ref) {
        return ref.substring(ref.lastIndexOf('/') + 1);
    }

    /** API Request/Response 설명에 하단 Schemas 로 가는 링크를 단다. */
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

    static void sortSchemas(OpenAPI openApi) {
        Map<String, Schema> schemas = openApi.getComponents().getSchemas();
        if (schemas == null || schemas.isEmpty()) {
            return;
        }
        Map<String, Schema> ordered = new LinkedHashMap<>();
        schemas.entrySet().stream()
                .sorted(Comparator
                        .comparing((Map.Entry<String, Schema> e) -> groupName(e.getKey()))
                        .thenComparingInt(e -> kind(e.getKey())))
                .forEach(e -> ordered.put(e.getKey(), e.getValue()));
        openApi.getComponents().setSchemas(ordered);
    }

    private static String groupName(String name) {
        return name.replace("Request", "")
                .replace("Response", "")
                .trim()
                .toLowerCase();
    }

    private static int kind(String name) {
        if (name.endsWith("Request")) {
            return 1;
        }
        if (name.endsWith("Response")) {
            return 2;
        }
        return 3;
    }
}
