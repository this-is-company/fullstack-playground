package com.example.cascade.catalog;

public record CatalogStats(
        int divisions,
        int departments,
        int teamsPerDepartment,
        int repeatsPerTeam,
        long teamRows,
        long teamCodes,
        long probeDivisionMs,
        long probeDepartmentMs,
        long probeTeamMs
) {
}
