package com.example.cascade.catalog;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface CatalogMapper {

    List<CatalogOption> findDivisions();

    List<CatalogOption> findDepartments(@Param("divisionId") long divisionId);

    List<CatalogOption> findTeams(@Param("departmentId") long departmentId);

    int countDivision(@Param("id") long id);

    int countDepartment(@Param("id") long id);
}
