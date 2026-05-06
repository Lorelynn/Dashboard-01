import { useState } from "react";
import { useFinance } from "../context/FinanceContext";
import App from '../App'

function TransactionForm() {

    const { addTransaction } = useFinance();

    const {transaction, setTransaction } = useFinance();
    const [inputTransactionTitle, setInputTransactionTitle] = useState("")
    const [inputTransactionAmount, setInputTransactionAmount] = useState("")
    const [inputTransactionType, setInputTransactionType] = useState("EXPENSE")
    const [inputTransactionCategory, setInputTransactionCategory] = useState("Food & Drink")
    const [inputTransactionDate, setInputTransactionDate] = useState("")

    const append = (e) =>{
        e.preventDefault()

        if(inputTransactionTitle.trim() === '' || inputTransactionAmount.trim() === '' || inputTransactionType.trim() === '' || inputTransactionCategory.trim() === '' || inputTransactionDate.trim() === '') {
            alert("Semua data harus diisi!");
            return;
        }

        const listBaru = {
            id:`trx-${Date.now()}`,
            title : inputTransactionTitle,
            amount : Number(inputTransactionAmount),
            type : inputTransactionType,
            category: inputTransactionCategory,
            date : inputTransactionDate
        }

        addTransaction(listBaru);

        // buka transaction dl bru masukin list baru
        // kalo di tuker berarti masukin list baru dlu baru buka transaction
        // setTransaction([...transaction, listBaru])

        setInputTransactionTitle("")
        setInputTransactionAmount("")
        setInputTransactionType("EXPENSE")
        setInputTransactionCategory("Food & Drink")
        setInputTransactionDate("")
    }

    return(
        <div >
            {/* span inline, p ada br */}
            <form onSubmit={append}>
                <div className="form-add" style={{width: '100%'}}>
                    <div style={{backgroundColor:'blue', color:'white', padding:'0.5rem', borderTopRightRadius: '10px', borderTopLeftRadius: '10px'}}>Add Transaction</div> 
                    
                    <div className="form-content">
                        <div>
                            <p>Transaction Title</p>
                            <input 
                                type="text"
                                value={inputTransactionTitle} 
                                onChange={(e) => setInputTransactionTitle(e.target.value)}
                                placeholder="Input Title"
                            />
                        </div>

                        <div>
                            <p>Amount</p>
                            <input 
                                type="text"
                                value={inputTransactionAmount}
                                onChange={(e) => setInputTransactionAmount(e.target.value)}
                                placeholder="Input Amount"
                            />
                        </div>

                        <div className="form-option">
                            <div>
                                <p>Transaction Type</p>
                                <select value={inputTransactionType} onChange={(e) => setInputTransactionType(e.target.value)}>
                                    <option value="EXPENSE">Expense</option>
                                    <option value="INCOME">Income</option>
                                </select>
                            </div>

                            <div>
                                <p>Transaction Title</p>
                                <select value={inputTransactionCategory} onChange={(e) => setInputTransactionCategory(e.target.value)}>
                                    <option value="Food & Drink">Food & Drink</option>
                                    <option value="Transport">Transport</option>
                                    <option value="Utilities">Utilities</option>
                                </select>
                            </div>
                        </div>


                        <div>
                            <p>Transaction Title</p>
                            <input 
                                type="date"
                                value={inputTransactionDate}
                                onChange={(e) => setInputTransactionDate(e.target.value)}
                                placeholder="Input Date"
                            />
                        </div>

                        <button type="submit" style={{ marginTop: '10px' }}>Add Transaction</button>
                    </div>

                </div>
            </form>

        </div>
    )

}

export default TransactionForm;