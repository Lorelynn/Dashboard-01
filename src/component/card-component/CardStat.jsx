import { useFinance } from '../../context/FinanceContext';
import Card from './Card';

export default function CardStat({type}) {

    const { balance, income, expense } = useFinance();

    const getCardData = () => {
        switch (type) {
            case 'balance':
                return { label: 'SALDO TOTAL', value: balance, color: 'blue' };
                break;
            case 'income':
                return { label: 'TOTAL PEMASUKAN', value: `+${income}`, color: 'green' };
                break;
            case 'expense':
                return { label: 'TOTAL PENGELUARAN', value: `-${expense}`, color: 'red' };
                break;
            default:
                return {};
        }
    }
    const card = getCardData(); // simpen gasilnya ke const card


    return(
        <Card style={{backgroundColor : card.color, color: 'white', borderRadius : '10px', padding: '1rem', flex: '1'}}>
            <span>{card.label}</span>
            <br/>
            <span>Rp.{card.value}</span>
        </Card>
    )

}