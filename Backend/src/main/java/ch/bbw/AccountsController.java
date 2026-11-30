package ch.bbw;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
public class AccountsController {
    private final BankService bankService;

    public AccountsController(BankService bankService) {
        this.bankService = bankService;
    }

    public record CreatedAccount(String id) {}

    @PostMapping("/accounts/savings")
    public CreatedAccount openSavingsAccount() {
        String id = bankService.openSavingsAccount();
        return new CreatedAccount(id);
    }
}
