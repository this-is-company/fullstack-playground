package com.example.lookup;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class ConditionApiTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void hierarchyCarriesCompanyDivisionAndPlant() throws Exception {
        mockMvc.perform(get("/api/conditions/hierarchy"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.rows.length()").value(5))
                .andExpect(jsonPath("$.rows[0].companyCode").value("C01"))
                .andExpect(jsonPath("$.rows[0].companyName").value("한빛전자"))
                .andExpect(jsonPath("$.rows[0].divisionCode").value("D11"))
                .andExpect(jsonPath("$.rows[0].plantCode").value("P111"))
                .andExpect(jsonPath("$.rows[2].divisionCode").value("D12"))
                .andExpect(jsonPath("$.rows[2].plantCode").value("P121"))
                .andExpect(jsonPath("$.rows[3].companyCode").value("C02"));
    }

    @Test
    void linesFollowCompanyAndPlant() throws Exception {
        mockMvc.perform(get("/api/conditions/lines")
                        .param("companyCode", "C01")
                        .param("plantCode", "P111"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.options.length()").value(2))
                .andExpect(jsonPath("$.options[0].code").value("L111"))
                .andExpect(jsonPath("$.options[1].code").value("L112"));

        mockMvc.perform(get("/api/conditions/lines")
                        .param("companyCode", "C02")
                        .param("plantCode", "P111"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.options.length()").value(0));

        mockMvc.perform(get("/api/conditions/lines")
                        .param("companyCode", "C01")
                        .param("companyCode", "C02")
                        .param("plantCode", "P111")
                        .param("plantCode", "P211"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.options.length()").value(3))
                .andExpect(jsonPath("$.options[2].code").value("L311"));

        mockMvc.perform(get("/api/conditions/lines").param("companyCode", "C01"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void crewsRefetchFromDivisionOrLine() throws Exception {
        mockMvc.perform(get("/api/conditions/crews")
                        .param("divisionCode", "D11")
                        .param("divisionCode", "D12"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.options.length()").value(5));

        mockMvc.perform(get("/api/conditions/crews").param("divisionCode", "D11"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.options.length()").value(4))
                .andExpect(jsonPath("$.options[0].code").value("W01"))
                .andExpect(jsonPath("$.options[3].code").value("W04"));

        mockMvc.perform(get("/api/conditions/crews").param("lineCode", "L111"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.options.length()").value(2))
                .andExpect(jsonPath("$.options[1].name").value("야간A조"));

        mockMvc.perform(get("/api/conditions/crews")
                        .param("divisionCode", "D11")
                        .param("lineCode", "L111"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.options.length()").value(2));

        mockMvc.perform(get("/api/conditions/crews")
                        .param("divisionCode", "D12")
                        .param("lineCode", "L111"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.options.length()").value(0));

        mockMvc.perform(get("/api/conditions/crews"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("사업부 또는 라인이 필요합니다."));
    }

    @Test
    void itemsNeedANameAndAcceptTheFirstFiveFilters() throws Exception {
        mockMvc.perform(get("/api/conditions/items"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("검색어는 1글자 이상이어야 합니다."));

        mockMvc.perform(get("/api/conditions/items").param("keyword", " "))
                .andExpect(status().isBadRequest());

        mockMvc.perform(get("/api/conditions/items").param("keyword", "세"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.items.length()").value(2))
                .andExpect(jsonPath("$.items[0].code").value("IT100"))
                .andExpect(jsonPath("$.items[0].name").value("세탁기 제어보드"))
                .andExpect(jsonPath("$.items[1].code").value("IT110"));

        mockMvc.perform(get("/api/conditions/items")
                        .param("keyword", "세")
                        .param("companyCode", "C01")
                        .param("divisionCode", "D11")
                        .param("plantCode", "P111")
                        .param("lineCode", "L111")
                        .param("crewCode", "W01"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.items.length()").value(1))
                .andExpect(jsonPath("$.items[0].code").value("IT100"));

        mockMvc.perform(get("/api/conditions/items")
                        .param("keyword", "모")
                        .param("companyCode", "C02"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.items.length()").value(2))
                .andExpect(jsonPath("$.items[0].code").value("IT400"));

        mockMvc.perform(get("/api/conditions/items").param("keyword", "oled"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.items.length()").value(2));
    }

    @Test
    void extrasAreFourIndependentLists() throws Exception {
        mockMvc.perform(get("/api/conditions/extras"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.region.length()").value(3))
                .andExpect(jsonPath("$.region[0].code").value("R01"))
                .andExpect(jsonPath("$.year.length()").value(3))
                .andExpect(jsonPath("$.status.length()").value(3))
                .andExpect(jsonPath("$.status[1].code").value("HOLD"))
                .andExpect(jsonPath("$.grade.length()").value(3))
                .andExpect(jsonPath("$.grade[0].name").value("A등급"));
    }
}
