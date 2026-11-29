package com.example.lookup.condition;

import com.example.lookup.condition.LookupModels.ExtrasResponse;
import com.example.lookup.condition.LookupModels.HierarchyResponse;
import com.example.lookup.condition.LookupModels.ItemsResponse;
import com.example.lookup.condition.LookupModels.OptionsResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/conditions")
public class ConditionController {

    private final ConditionService conditions;

    public ConditionController(ConditionService conditions) {
        this.conditions = conditions;
    }

    @GetMapping("/hierarchy")
    public HierarchyResponse hierarchy() {
        return conditions.hierarchy();
    }

    @GetMapping("/lines")
    public OptionsResponse lines(
            @RequestParam List<String> companyCode,
            @RequestParam List<String> plantCode) {
        return conditions.lines(companyCode, plantCode);
    }

    @GetMapping("/crews")
    public OptionsResponse crews(
            @RequestParam(required = false) List<String> divisionCode,
            @RequestParam(required = false) List<String> lineCode) {
        return conditions.crews(divisionCode, lineCode);
    }

    @GetMapping("/items")
    public ItemsResponse items(
            @RequestParam(required = false) List<String> companyCode,
            @RequestParam(required = false) List<String> divisionCode,
            @RequestParam(required = false) List<String> plantCode,
            @RequestParam(required = false) List<String> lineCode,
            @RequestParam(required = false) List<String> crewCode,
            @RequestParam(required = false) String keyword) {
        return conditions.items(companyCode, divisionCode, plantCode, lineCode, crewCode, keyword);
    }

    @GetMapping("/extras")
    public ExtrasResponse extras() {
        return conditions.extras();
    }
}
