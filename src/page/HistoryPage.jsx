import { useFinance } from "../context/FinanceContext";
import Buttons from '../component/button-component/Buttons'

export default function HistoryTable() {
    const { transactions, deleteTransaction } = useFinance();

    return (
        <div className="transaction-history">
            <span>Recent Transactions</span>
            <hr />
            <table>
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Amount</th>
                        <th>Type</th>
                        <th>Category</th>
                        <th>Date</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {transactions.map((item) => (
                        <tr key={item.id}>
                            <td>{item.title}</td>

                            <td style={{ color: item.type === "INCOME" ? "#22c55e" : "#ef4444" }}>
                                {item.type === "INCOME" ? "+" : "-"}
                                Rp {item.amount.toLocaleString("id-ID")}
                            </td>
                            
                            <td>{item.type === "INCOME" ? "Income" : "Expense"}</td>
                            <td>{item.category}</td>
                            <td>{item.date}</td>
                            <td>
                                <Buttons 
                                    onClick={() => deleteTransaction(item.id)}
                                    style={{ cursor: 'pointer', backgroundColor: 'red', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px' }}
                                >
                                    Delete
                                </Buttons>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}