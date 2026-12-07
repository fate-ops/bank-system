package ch.bbw;

import ch.bbw.exceptions.InvalidAmountException;
import ch.bbw.exceptions.InvalidDateException;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
public class AccountsController {
    private final BankService bankService;

    public AccountsController(BankService bankService) {
        this.bankService = bankService;
    }

    public record CreatedAccount(String id) {}
    public record BalanceResponse(long balance) {}
    public record DepositRequest(long amount) {}
    public record WithdrawRequest(long amount) {}
    public record ErrorResponse(String error) {}

    @PostMapping("/accounts/savings")
    public CreatedAccount openSavingsAccount() {
        String id = bankService.openSavingsAccount();
        return new CreatedAccount(id);
    }

    @GetMapping("/accounts/{id}/balance")
    public BalanceResponse getBalance(@PathVariable("id") String id)
            throws InvalidAmountException {
        long balance = bankService.getBalance(id);
        return new BalanceResponse(balance);
    }

    @PostMapping("/accounts/{id}/deposit")
    public BalanceResponse deposit(@PathVariable("id") String id,
                                   @RequestBody DepositRequest request)
            throws InvalidAmountException, InvalidDateException {
        long balance = bankService.deposit(id, request.amount());
        return new BalanceResponse(balance);
    }

    @PostMapping("/accounts/{id}/withdraw")
    public BalanceResponse withdraw(@PathVariable("id") String id,
                                    @RequestBody WithdrawRequest request)
            throws InvalidAmountException, InvalidDateException {
        long balance = bankService.withdraw(id, request.amount());
        return new BalanceResponse(balance);
    }

    @ExceptionHandler(InvalidAmountException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public ErrorResponse handleInvalidAmount(InvalidAmountException exception) {
        return new ErrorResponse(exception.getMessage());
    }
}