package com.coekipia.backend_java.lib;


import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Objects;
import java.util.function.Function;

public class FilterSortFunction {
    // T is the object type
    // V is the filter value type
    public static <T, V> List<T> filterAndSort(
        List<T> items,
        Function<T, V> filterBy,
        V filterValue,
        Comparator<T> sortBy,
        boolean ascending
    ) {
        List<T> result = new ArrayList<>();

        // Filter
        for (T item : items) {
            if (Objects.equals(filterBy.apply(item), filterValue)) {
                result.add(item);
            }
        }

        // Sort
        if (ascending) {
            result.sort(sortBy);
        } else {
            result.sort(sortBy.reversed());
        }

        return result;
    }
}
