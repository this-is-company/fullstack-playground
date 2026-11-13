package com.example.cascade.catalog;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "seed")
public class SeedProperties {

    private int divisions = 20;
    private int departmentsPerDivision = 30;
    private int teamsPerDepartment = 40;
    private int repeatsPerTeam = 200;

    public int getDivisions() {
        return divisions;
    }

    public void setDivisions(int divisions) {
        this.divisions = divisions;
    }

    public int getDepartmentsPerDivision() {
        return departmentsPerDivision;
    }

    public void setDepartmentsPerDivision(int departmentsPerDivision) {
        this.departmentsPerDivision = departmentsPerDivision;
    }

    public int getTeamsPerDepartment() {
        return teamsPerDepartment;
    }

    public void setTeamsPerDepartment(int teamsPerDepartment) {
        this.teamsPerDepartment = teamsPerDepartment;
    }

    public int getRepeatsPerTeam() {
        return repeatsPerTeam;
    }

    public void setRepeatsPerTeam(int repeatsPerTeam) {
        this.repeatsPerTeam = repeatsPerTeam;
    }

    public long teamRows() {
        return (long) divisions * departmentsPerDivision * teamsPerDepartment * repeatsPerTeam;
    }
}
