package com.coekipia.backend_java.products;

public record Product(
    int id,
    String name,
    String category,
    int price,
    int stock,
    boolean available
) {}