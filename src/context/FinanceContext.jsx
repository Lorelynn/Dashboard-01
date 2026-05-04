import { useContext, createContext, useEffect, useState } from "react";
import { initialData } from "../data";

const FinanceContext = createContext();

export function FinanceProvider({children}) {

    const [transactions, setTransactions] = useState(() => {
        const savedData = localStorage.getItem("fintrack_data");
        return savedData ? JSON.parse(savedData) : initialData; 
    });

    useEffect(() => {
        localStorage.setItem("fintrack_data", JSON.stringify(transactions));
    }, [transactions]);

    let totalIncome = 0;
    let totalExpense = 0;
    let totalBalance = 0;

    transactions.forEach((item) => {
        if (item.type === "INCOME") {
            totalIncome += item.amount;
            totalBalance += item.amount;
        } else if (item.type === "EXPENSE") {
            totalExpense += item.amount;
            totalBalance -= item.amount;
        }
    });

    const addTransaction = (newTx) => {s
        setTransactions([newTx, ...transactions]);
    };

    const deleteTransaction = (id) => {
        setTransactions(transactions.filter(tx => tx.id !== id));

        setTransactions(dataTerbaru);

        localStorage.setItem("fintrack_data", JSON.stringify(dataTerbaru));
    };

   return(
    <FinanceContext.Provider value={{ 
        transactions, 
        balance: totalBalance, 
        income: totalIncome, 
        expense: totalExpense,
        addTransaction,
        deleteTransaction
    }}>
        {children}
    </FinanceContext.Provider>
   )
}

//custom hook
export const useFinance = () => useContext(FinanceContext);

