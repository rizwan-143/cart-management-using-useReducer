import { act, useEffect, useReducer } from 'react'
import {CartContext} from './CartContext'


function CartProvider({children}){

    const initialState = {
        cart : [],
    }

    const [state , dispatch] = useReducer(cartReducer , initialState)

    function cartReducer(state , action){

        if(action.type == "ADD_ITEM"){
            
            return {
                ...state , cart : [...state.cart ,  action.payload]
            }
        } else if(action.type === "REMOVE_ITEM"){
            return {
                ...state , cart : state.cart.filter(item => item.id !== action.payload.id)
            }
        }else if (action.type === "INCREASE_QTY"){
            return {
                ...state ,
                cart : state.cart.map((item) => item.id === action.payload ? {...item , quantity : item.quantity + 1} : item)
            }
        }else if (action.type === "DECREASE_QTY"){
            return {
                ...state ,
                cart : state.cart.map((item) => item.id === action.payload ? {...item , quantity : item.quantity - 1} : item)
            }
        }

    }
 
    useEffect(() => {
        console.log('cart items: ' , state);
        
    } , [state])

    return (
        <>

        <CartContext.Provider value={{ cart: state.cart, dispatch }}>
            {children}
        </CartContext.Provider>
        
        </>
    )
}

export default CartProvider