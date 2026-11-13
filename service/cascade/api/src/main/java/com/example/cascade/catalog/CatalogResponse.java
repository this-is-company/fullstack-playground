package com.example.cascade.catalog;

import java.util.List;

public record CatalogResponse(long elapsedMs, int optionCount, List<CatalogOption> options) {
}
