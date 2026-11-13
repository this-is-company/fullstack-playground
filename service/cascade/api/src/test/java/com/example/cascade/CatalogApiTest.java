package com.example.cascade;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest(properties = {
        "seed.divisions=2",
        "seed.departments-per-division=2",
        "seed.teams-per-department=3",
        "seed.repeats-per-team=2",
        "spring.datasource.url=jdbc:h2:mem:cascade-test;MODE=PostgreSQL;DB_CLOSE_DELAY=-1;DATABASE_TO_LOWER=TRUE"
})
@AutoConfigureMockMvc
class CatalogApiTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void divisionsComeFromTheDivisionTable() throws Exception {
        mockMvc.perform(get("/api/catalog/divisions"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.optionCount").value(2))
                .andExpect(jsonPath("$.options[0].code").value("DV01"))
                .andExpect(jsonPath("$.options[1].code").value("DV02"));
    }

    @Test
    void departmentsFollowTheSelectedDivision() throws Exception {
        mockMvc.perform(get("/api/catalog/divisions/1/departments"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.optionCount").value(2))
                .andExpect(jsonPath("$.options[0].code").value("DP0101"))
                .andExpect(jsonPath("$.options[1].code").value("DP0102"));

        mockMvc.perform(get("/api/catalog/divisions/2/departments"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.options[0].code").value("DP0201"));
    }

    @Test
    void teamsFollowTheSelectedDepartmentAndDropRetiredRows() throws Exception {
        mockMvc.perform(get("/api/catalog/departments/1/teams"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.optionCount").value(3))
                .andExpect(jsonPath("$.options[0].code").value("TM010101"))
                .andExpect(jsonPath("$.options[2].code").value("TM010103"));

        mockMvc.perform(get("/api/catalog/departments/2/teams"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.options[0].code").value("TM010201"));
    }

    @Test
    void unknownParentIs404() throws Exception {
        mockMvc.perform(get("/api/catalog/divisions/9/departments"))
                .andExpect(status().isNotFound());
        mockMvc.perform(get("/api/catalog/departments/9/teams"))
                .andExpect(status().isNotFound());
    }

    @Test
    void statsExposeTheSeedShape() throws Exception {
        mockMvc.perform(get("/api/catalog/stats"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.divisions").value(2))
                .andExpect(jsonPath("$.departments").value(4))
                .andExpect(jsonPath("$.teamCodes").value(12))
                .andExpect(jsonPath("$.teamRows").value(24))
                .andExpect(jsonPath("$.repeatsPerTeam").value(2));
    }
}
