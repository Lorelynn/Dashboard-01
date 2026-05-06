import { useContext } from "react"
import { useFinance } from "../context/FinanceContext"

export default function Navbar(){

    const {balance} = useFinance();

    return(
        <nav>
            <span>FinTrack</span>

            <div>
                <span>Total Balance</span>
                <span>Rp {balance.toLocaleString('id-ID')}</span>
            </div>
        </nav>
    )
}