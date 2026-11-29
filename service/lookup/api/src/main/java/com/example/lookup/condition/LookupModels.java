package com.example.lookup.condition;

import java.util.List;

public final class LookupModels {

    private LookupModels() {
    }

    public record HierarchyRow(
            String companyCode,
            String companyName,
            String divisionCode,
            String divisionName,
            String plantCode,
            String plantName) {
    }

    public record CodeName(String code, String name) {
    }

    public record Item(String code, String name) {
    }

    public record HierarchyResponse(List<HierarchyRow> rows) {
    }

    public record OptionsResponse(List<CodeName> options) {
    }

    public record ItemsResponse(List<Item> items) {
    }

    public record ExtrasResponse(
            List<CodeName> region,
            List<CodeName> year,
            List<CodeName> status,
            List<CodeName> grade) {
    }

    public record ErrorResponse(String message) {
    }
}
