const initialStateCustomer = {
    fullName: "",
    nationalId:"",
    createdAt: "",
}

export default function customerReducer (state=initialStateCustomer, action) {
    switch(action.type) {
        case "create/customer":
            return {
                ...state,
                fullName: action.payload.fullName,
                nationalId: action.payload.nationalId,
                createdAt: action.payload.createdAt
            }
        default: return state;
    }
}


export function createCustomer(fullName, nationalId) {
    return {type:"create/customer", payload:{fullName, 
        nationalId }}
    }