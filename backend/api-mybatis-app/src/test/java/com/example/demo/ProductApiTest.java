package com.example.demo;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.containsString;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class ProductApiTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void list_success_arrayData() throws Exception {
        mockMvc.perform(get("/api/products"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("SUCCESS"))
                .andExpect(jsonPath("$.data").isArray())
                .andExpect(jsonPath("$.error").isEmpty());
    }

    @Test
    void get_missingProduct_isBadRequest() throws Exception {
        mockMvc.perform(get("/api/products/99"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value("BUSINESS_ERROR"))
                .andExpect(jsonPath("$.data").isEmpty())
                .andExpect(jsonPath("$.error.code").value("PRODUCT_NOT_FOUND"))
                .andExpect(jsonPath("$.error.message").value("상품이 없습니다"));
    }

    @Test
    void unknownPath_isNotFound() throws Exception {
        mockMvc.perform(get("/api/no-such"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value("BUSINESS_ERROR"))
                .andExpect(jsonPath("$.error.code").value("NOT_FOUND"))
                .andExpect(jsonPath("$.error.message").value("요청한 주소를 찾을 수 없습니다"));
    }

    @Test
    void wrongMethod_isMethodNotAllowed() throws Exception {
        mockMvc.perform(post("/api/products/1"))
                .andExpect(status().isMethodNotAllowed())
                .andExpect(jsonPath("$.error.code").value("METHOD_NOT_ALLOWED"))
                .andExpect(jsonPath("$.error.message").value("허용되지 않은 메서드입니다"));
    }

    @Test
    void wrongContentType_isUnsupportedMediaType() throws Exception {
        mockMvc.perform(post("/api/products")
                        .contentType(MediaType.TEXT_PLAIN)
                        .content("name"))
                .andExpect(status().isUnsupportedMediaType())
                .andExpect(jsonPath("$.error.code").value("UNSUPPORTED_MEDIA_TYPE"))
                .andExpect(jsonPath("$.error.message").value("지원하지 않는 Content-Type입니다"));
    }

    @Test
    void serverError_isInternalError() throws Exception {
        mockMvc.perform(get("/api/products/demo/server-error"))
                .andExpect(status().isInternalServerError())
                .andExpect(jsonPath("$.status").value("SERVER_ERROR"))
                .andExpect(jsonPath("$.error.code").value("INTERNAL_ERROR"))
                .andExpect(jsonPath("$.error.message").value("내부 오류가 발생했습니다"));
    }

    @Test
    void swagger_showsOnlyDeclaredErrorsOnTheOperation() throws Exception {
        mockMvc.perform(get("/v3/api-docs"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.info.description").value(containsString("NOT_FOUND")))
                .andExpect(jsonPath("$.paths['/api/products/{id}'].get.responses['400'].content['application/json'].examples.PRODUCT_NOT_FOUND.value.error.code")
                        .value("PRODUCT_NOT_FOUND"))
                .andExpect(jsonPath("$.paths['/api/products/{id}'].get.responses['404']").doesNotExist())
                .andExpect(jsonPath("$.paths['/api/products/{id}'].get.responses['405']").doesNotExist())
                .andExpect(jsonPath("$.paths['/api/products'].post.responses['400'].content['application/json'].examples.VALIDATION_ERROR.value.error.code")
                        .value("VALIDATION_ERROR"));
    }

    @Test
    void create_validation_businessError() throws Exception {
        mockMvc.perform(post("/api/products")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"\",\"price\":-1,\"stock\":0}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value("BUSINESS_ERROR"))
                .andExpect(jsonPath("$.error.code").value("VALIDATION_ERROR"));
    }
}
