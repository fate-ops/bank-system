package ch.bbw;

import org.springframework.stereotype.Service;
import ch.bbw.exceptions.InvalidAmountException;
import ch.bbw.exceptions.InvalidDateException;

@Service
public class BankService {
    private final Bank bank = Bank.getInstance();

    public long getBalance(String id) throws InvalidAmountException {
        return bank.getBalance(id);
    }

    public String openSavingsAccount() {
        return bank.createSavingsAccount();
    }

    public long withdraw(String id, long amount)
            throws InvalidAmountException, InvalidDateException {
        return bank.withdraw(id, Scheduled.now(), amount);
    }

        public long deposit(String id, long amount)
        throws InvalidAmountException, InvalidDateException {
            bank.deposit(id, Scheduled.now(), amount);
            return bank.getBalance(id);
        }
}
