package com.finnance.transactions;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.YearMonth;
import java.util.List;
import java.util.UUID;

@Service
public class TransactionService {

    private final TransactionRepository repository;

    public TransactionService(TransactionRepository repository){
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<TransactionResponse> listAllByMonth(YearMonth month){

        LocalDate begin = month.atDay(1);
        LocalDate end = month.atEndOfMonth();

        return repository.findByDeletedAtIsNullAndOccurredOnBetweenOrderByOccurredOnDescCreatedAtDesc(
               begin, end
            )
            .stream()
            .map(TransactionResponse::from)
            .toList();
    }
}
