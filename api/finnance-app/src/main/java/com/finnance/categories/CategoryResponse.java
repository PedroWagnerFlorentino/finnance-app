package com.finnance.categories;

import com.finnance.common.TransactionType;

import java.util.UUID;

public record CategoryResponse(UUID id, String name, TransactionType type) {
    public static CategoryResponse from (Category category){
        return new CategoryResponse(category.getId(), category.getName(), category.getType());
    }
}
