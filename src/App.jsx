import CreateCustomer from "./features/customers/CreateCustomer";
import Customer from "./features/customers/Customer";

import AccountOperations from "./features/accounts/AccountOperations";
import BalanceDisplay from "./features/accounts/BalanceDisplay";
import { useSelector } from "react-redux";

export default function App() {
  const fullName = useSelector(store=> store.customer.fullName)
  return (
    <div>
     
    <h1>The react-redux bank</h1>
     {fullName === "" ? <CreateCustomer /> : 
    <>
    <BalanceDisplay />
    <Customer />
    <AccountOperations />
    </>
    }
    </div>
  )
}