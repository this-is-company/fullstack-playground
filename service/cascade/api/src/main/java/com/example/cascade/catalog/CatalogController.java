package com.example.cascade.catalog;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/catalog")
public class CatalogController {

    private final CatalogService catalogService;
    private final CatalogSeeder catalogSeeder;

    public CatalogController(CatalogService catalogService, CatalogSeeder catalogSeeder) {
        this.catalogService = catalogService;
        this.catalogSeeder = catalogSeeder;
    }

    @GetMapping("/stats")
    public CatalogStats stats() {
        return catalogSeeder.stats();
    }

    @GetMapping("/divisions")
    public CatalogResponse divisions() {
        return catalogService.divisions();
    }

    @GetMapping("/divisions/{divisionId}/departments")
    public CatalogResponse departments(@PathVariable long divisionId) {
        return catalogService.departments(divisionId);
    }

    @GetMapping("/departments/{departmentId}/teams")
    public CatalogResponse teams(@PathVariable long departmentId) {
        return catalogService.teams(departmentId);
    }
}
