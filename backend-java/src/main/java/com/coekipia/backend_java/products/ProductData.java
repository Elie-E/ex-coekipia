package com.coekipia.backend_java.products;

import java.util.List;

public class ProductData {

    public static final List<Product> PRODUCTS = List.of(
        new Product(1, "Tente 2 places", "Bivouac", 180, 12, true),
        new Product(2, "Sac de couchage", "Bivouac", 95, 20, true),
        new Product(3, "Sac à dos 50L", "Randonnée", 130, 0, false),
        new Product(4, "Bâtons de marche", "Randonnée", 65, 8, true),
        new Product(5, "Réchaud à gaz", "Cuisine", 45, 5, true),
        new Product(6, "Popote en titane", "Cuisine", 55, 0, false),
        new Product(7, "Matelas gonflable", "Bivouac", 85, 15, true),
        new Product(8, "Gourde filtrante", "Hydratation", 40, 10, true),
        new Product(9, "Lampe frontale", "Accessoires", 35, 25, true),
        new Product(10, "Boussole", "Accessoires", 20, 0, false)
    );
}