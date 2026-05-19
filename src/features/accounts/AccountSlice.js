import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    balance:0,
    loan:0,
    loanPurpose: "",
    isLoading: false,
}

const accountSlice = createSlice({
        name:"account",
        initialState,
        reducers : {
            deposit(state, action) {
                state.balance+=action.payload;
            },
            withdraw(state, action) {
                state.balance -= action.payload;
            },
            requestLoan: {
                prepare(amount, purpose) {
                    return {
                        payload: {amount, purpose}
                    }
                },
                reducer(state, action) {
                if(state.loan > 0 ) return state
                state.loan = action.payload.amount;
                state.loanPurpose = action.payload.purpose;
                state.balance += action.payload.amount;
            },
            },


            payloan(state, action) {
                state.balance -= state.loan;
                state.loan = 0;
                state.loanPurpose ="";
            },
            
        },
});

export const {deposit, withdraw, requestLoan, payloan} = accountSlice.actions   
export default accountSlice.reducer
console.log(requestLoan(100))
/*
export default function accountReducer(state = initialState, action) {
    switch(action.type) {
        case "deposit":
            return {
                ...state, balance: state.balance + action.payload
            }
        default : return state
    }
}


export function deposit(amount, currency) {
    if(currency === "USD") return {type: "deposit", payload: amount};

    // middleware   
    return async function (dispatch, getState) {
        // API Call
            const res = await fetch(`https://api.frankfurter.app/latest?amount=${amount}&from=${currency}to=USD`)
            const data = await res.json()
            const converted = data.rate.USD;
        // return action
        dispatch({type:"deposit", payload:converted})
    };
}

*/

