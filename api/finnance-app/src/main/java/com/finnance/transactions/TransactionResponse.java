package com.finnance.transactions;


import com.finnance.categories.CategoryResponse;
import com.finnance.common.TransactionType;

import java.time.LocalDate;
import java.util.UUID;

public record TransactionResponse(
    UUID id,
    TransactionType type,
    Long amountCents,
    CategoryResponse category,
    String title,
    String note,
    LocalDate occurredOn
) {
    public static TransactionResponse from (Transaction transaction){
        return new TransactionResponse(
            transaction.getId(),
            transaction.getType(),
            transaction.getAmountCents(),
            CategoryResponse.from(transaction.getCategory()),
            transaction.getTitle(),
            transaction.getNote(),
            transaction.getOccurredOn()
        );
    }

}
