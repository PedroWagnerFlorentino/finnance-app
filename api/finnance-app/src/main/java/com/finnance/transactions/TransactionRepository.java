package com.finnance.transactions;

import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

public interface TransactionRepository extends JpaRepository<Transaction, UUID> {

    @EntityGraph(attributePaths = "category")
    List<Transaction> findByDeletedAtIsNullAndOccurredOnBetweenOrderByOccurredOnDescCreatedAtDesc(
        LocalDate start, LocalDate end);

}
