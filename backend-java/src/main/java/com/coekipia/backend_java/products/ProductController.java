package com.coekipia.backend_java.products;

import static com.coekipia.backend_java.lib.FilterSortFunction.filterAndSort;

import java.util.Comparator;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@CrossOrigin(origins = {
    "http://localhost:4200",
    "http://localhost:5173"
})
public class ProductController {

    @GetMapping("/health")
    public Map<String, String> health() {
        return Map.of("status", "ok");
    }

    @GetMapping("/api/products")
    public List<Product> getProducts() {
        return ProductData.PRODUCTS;
    }

    @PostMapping("/api/products/search")
    public List<Product> search(@RequestBody Map<String, Object> options) {

        List<Product> products = ProductData.PRODUCTS;

        // Retrieve search options
        String filterBy = requireString(options.get("filterBy"));
        Object filterValue = options.get("filterValue");
        String sortBy = requireString(options.get("sortBy"));
        String sortOrder = requireString(options.get("sortOrder"));

        // Validate sort order
        if (!sortOrder.equals("asc") && !sortOrder.equals("desc")) {
            throw badRequest("Invalid sort order");
        }

        boolean ascending = sortOrder.equals("asc");

        // Select the sorting property
        Comparator<Product> comparator = switch (sortBy) {
            case "id" -> Comparator.comparing(Product::id);
            case "name" -> Comparator.comparing(Product::name);
            case "category" -> Comparator.comparing(Product::category);
            case "price" -> Comparator.comparing(Product::price);
            case "stock" -> Comparator.comparing(Product::stock);
            case "available" -> Comparator.comparing(Product::available);
            default -> throw badRequest("Invalid sort property");
        };

        // Select the filtering property and call the generic function
        return switch (filterBy) {
            case "id" -> filterAndSort(
                products, p -> (double) p.id(), requireNumber(filterValue), comparator, ascending
            );
            case "name" -> filterAndSort(
                products, Product::name, requireString(filterValue), comparator, ascending
            );
            case "category" -> filterAndSort(
                products, Product::category, requireString(filterValue), comparator, ascending
            );
            case "price" -> filterAndSort(
                products, p -> (double) p.price(), requireNumber(filterValue), comparator, ascending
            );
            case "stock" -> filterAndSort(
                products, p -> (double) p.stock(), requireNumber(filterValue), comparator, ascending
            );
            case "available" -> filterAndSort(
                products, Product::available, requireBoolean(filterValue), comparator, ascending
            );
            default -> throw badRequest("Invalid filter property");
        };
    }

    // Validate string
    private String requireString(Object value) {
        if (value instanceof String text) return text;
        throw badRequest("Expected a string");
    }

    // Validate number
    private double requireNumber(Object value) {
        if (value instanceof Number number) {
            double result = number.doubleValue();
            return result == 0 ? 0.0 : result;
        }
        throw badRequest("Expected a number");
    }

    // Validate boolean
    private boolean requireBoolean(Object value) {
        if (value instanceof Boolean bool) return bool;
        throw badRequest("Expected a boolean");
    }

    // 400 HTTP error
    private ResponseStatusException badRequest(String message) {
        return new ResponseStatusException(HttpStatus.BAD_REQUEST, message);
    }
}
