import { useContext } from "react"
import { FinanceProvider } from "../context/FinanceContext"

export default function Navbar(){

    const {totalBalance} = useContext(FinanceContext);

    <nav>
        <span>FinTrack</span>

        <div>
            <span>Total Balance</span>
            <span>{totalBalance}</span>
        </div>
    </nav>
}