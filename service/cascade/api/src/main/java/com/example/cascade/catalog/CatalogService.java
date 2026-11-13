package com.example.cascade.catalog;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.concurrent.TimeUnit;
import java.util.function.Supplier;

@Service
public class CatalogService {

    private final CatalogMapper catalogMapper;

    public CatalogService(CatalogMapper catalogMapper) {
        this.catalogMapper = catalogMapper;
    }

    public CatalogResponse divisions() {
        return timed(catalogMapper::findDivisions);
    }

    public CatalogResponse departments(long divisionId) {
        if (catalogMapper.countDivision(divisionId) == 0) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "사업부가 없습니다");
        }
        return timed(() -> catalogMapper.findDepartments(divisionId));
    }

    public CatalogResponse teams(long departmentId) {
        if (catalogMapper.countDepartment(departmentId) == 0) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "부서가 없습니다");
        }
        return timed(() -> catalogMapper.findTeams(departmentId));
    }

    private CatalogResponse timed(Supplier<List<CatalogOption>> query) {
        long started = System.nanoTime();
        List<CatalogOption> rows = query.get();
        if (rows == null) {
            rows = List.of();
        }
        long elapsedMs = TimeUnit.NANOSECONDS.toMillis(System.nanoTime() - started);
        return new CatalogResponse(elapsedMs, rows.size(), rows);
    }
}
