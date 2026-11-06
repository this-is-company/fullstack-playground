package com.example.demo.config;

import com.example.demo.web.ApiErrorCode;
import io.swagger.v3.oas.models.Operation;
import io.swagger.v3.oas.models.examples.Example;
import io.swagger.v3.oas.models.media.Content;
import io.swagger.v3.oas.models.media.MediaType;
import io.swagger.v3.oas.models.media.Schema;
import io.swagger.v3.oas.models.responses.ApiResponse;
import io.swagger.v3.oas.models.responses.ApiResponses;
import org.springdoc.core.customizers.OperationCustomizer;
import org.springframework.core.annotation.AnnotatedElementUtils;
import org.springframework.stereotype.Component;
import org.springframework.web.method.HandlerMethod;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeMap;

/** 메서드에 단 @ApiErrorCode 만 그 API 응답으로 올린다. */
@Component
public class ApiErrorOperationCustomizer implements OperationCustomizer {

    static final String ERROR_SCHEMA = "ErrorEnvelope";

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
            byStatus.computeIfAbsent(error.status(), key -> new java.util.ArrayList<>()).add(error);
        }
        byStatus.forEach((status, group) ->
                operation.getResponses().addApiResponse(String.valueOf(status), response(status, group)));
        return operation;
    }

    private static ApiResponse response(int status, List<ApiErrorCode> errors) {
        MediaType media = new MediaType();
        Schema<?> schema = new Schema<>();
        schema.set$ref("#/components/schemas/" + ERROR_SCHEMA);
        media.setSchema(schema);
        StringBuilder description = new StringBuilder();
        for (ApiErrorCode error : errors) {
            if (!description.isEmpty()) {
                description.append('\n');
            }
            description.append(error.code()).append(": ").append(error.message());
            Example example = new Example();
            example.setSummary(error.code());
            example.setValue(body(status, error));
            media.addExamples(error.code(), example);
        }
        Content content = new Content();
        content.addMediaType(org.springframework.http.MediaType.APPLICATION_JSON_VALUE, media);
        return new ApiResponse().description(description.toString()).content(content);
    }

    private static Map<String, Object> body(int status, ApiErrorCode error) {
        Map<String, Object> errorBody = new LinkedHashMap<>();
        errorBody.put("code", error.code());
        errorBody.put("message", error.message());
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("status", status >= 500 ? "SERVER_ERROR" : "BUSINESS_ERROR");
        body.put("data", null);
        body.put("error", errorBody);
        return body;
    }
}
