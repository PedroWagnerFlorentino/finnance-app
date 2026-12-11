package com.finnance;

import com.finnance.transactions.TransactionRepository;
import com.finnance.transactions.TransactionService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.time.YearMonth;

import static org.mockito.Mockito.verify;

@ExtendWith(MockitoExtension.class)
public class TransactionServiceTests {

    @Mock
    TransactionRepository repository;

    @InjectMocks
    TransactionService transactionService;

    @Test
    void listByMonthSearchesUntilDay30InSeptember(){
        YearMonth september = YearMonth.of(2026, 9);
        transactionService.listAllByMonth(september);

        verify(repository).findByDeletedAtIsNullAndOccurredOnBetweenOrderByOccurredOnDescCreatedAtDesc(
            LocalDate.of(2026, 9, 1),
            LocalDate.of(2026, 9, 30)
        );
    }

    @Test
    void listByMonthSearchesUntilDay31InDecember() {
        YearMonth december = YearMonth.of(2026, 12);
        transactionService.listAllByMonth(december);

        verify(repository).findByDeletedAtIsNullAndOccurredOnBetweenOrderByOccurredOnDescCreatedAtDesc(
            LocalDate.of(2026, 12, 1),
            LocalDate.of(2026, 12, 31)
        );
    }

    @Test
    void listByMonthSearchesUntilDay29InLeapFebruary() {
        YearMonth february = YearMonth.of(2028, 2);
        transactionService.listAllByMonth(february);
        // Com ano bissexto
        verify(repository).findByDeletedAtIsNullAndOccurredOnBetweenOrderByOccurredOnDescCreatedAtDesc(
            LocalDate.of(2028, 2, 1),
            LocalDate.of(2028, 2, 29)
        );}

}
