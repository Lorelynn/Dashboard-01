import CardStat from "../component/card-component/CardStat";
import TransactionForm from "./TransactionForm";
import HistoryPage from './HistoryPage';

export default function Home(){
    return(
        <div className="content">
            <div className="home-header">
                <CardStat type="balance" />
                <CardStat type="income" />
                <CardStat type="expense" />
            </div>

            <div className="home-form">
                <div className="form">
                    <TransactionForm/>
                </div>

                <div className="history">
                    <HistoryPage />
                </div>
            </div>
        </div>
    )
}
