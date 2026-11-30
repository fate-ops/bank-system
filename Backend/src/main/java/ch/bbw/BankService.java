package ch.bbw;

import org.springframework.stereotype.Service;

@Service
public class BankService {
    private final Bank bank = Bank.getInstance();

    public String openSavingsAccount() {
        return bank.createSavingsAccount();
    }
}
