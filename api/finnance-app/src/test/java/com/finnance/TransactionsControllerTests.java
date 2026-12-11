package com.finnance;

import com.finnance.transactions.TransactionController;
import com.finnance.transactions.TransactionService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;

@WebMvcTest(TransactionController.class)
public class TransactionsControllerTests {

    @Autowired
    MockMvc mockMvc;

    @MockitoBean
    TransactionService transactionService;

    @Test
    void shouldRaise400WithoutMonth() throws Exception{
        mockMvc.perform(get("/transactions"))
            .andExpect(status().isBadRequest());

    }

    @Test
    void shouldResponse400WhenMonthIsInvalid() throws Exception{
        mockMvc.perform(get("/transactions")
                .param("month", "abc"))
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.status").value(400));

    }
    @Test
    void shouldResponse403WhenNotAllowOrigin() throws Exception{
        mockMvc.perform(get("/transactions")
                .param("month", "2026-12")
                .header("Origin", "http://fonte-nao-autorizada.com"))
            .andExpect(status().isForbidden());
    }

    @Test
    void shouldPassWithAllowedOrigin() throws Exception{
        mockMvc.perform(get("/transactions")
                .param("month", "2026-12")
                .header("Origin", "http://localhost:5173"))
            .andExpect(header().string("Access-Control-Allow-Origin", "http://localhost:5173"));
    }

    @Test
    void shouldResponseWithEmptyList() throws Exception{
        mockMvc.perform(get("/transactions")
                .param("month", "2026-12")
                .header("Origin", "http://localhost:5173"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$").isEmpty());
    }


}
