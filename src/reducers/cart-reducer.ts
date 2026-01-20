
import { db } from "../data/db"
import { CartGuitar , GuitarType} from '../types/index'

export type CartActions = 
    { type: 'add-to-cart', payload:{item:GuitarType}} |
    { type: 'remove-from-cart', payload:{id:GuitarType['id']}} |
    { type: 'decrease-quantity', payload:{id:GuitarType['id']}} |
    { type: 'increase-quantity', payload:{id:GuitarType['id']}} |
    { type: 'clear-cart'}

export type Cartstate = {
    data:GuitarType[],
    cart:CartGuitar[]
}

const initialCart = () : CartGuitar[] => {
    const localStorageCart = localStorage.getItem('cart');
    return localStorageCart ? JSON.parse(localStorageCart) : []
}

export const initialState:Cartstate = {
    data: db,
    cart: initialCart()
}

const MAX_ITEMS = 5
const MIN_ITEMS = 0

export const cartReducer = (
    state: Cartstate = initialState,
    actions:CartActions
) =>{

    if(actions.type === 'add-to-cart'){
        let updateCart: CartGuitar[] = []
        const itemExists = state.cart.find(data => data.id === actions.payload.item.id)
        if (itemExists) {
            updateCart = state.cart.map(item => {
                if(item.id === actions.payload.item.id){
                    if(item.quantity < MAX_ITEMS){
                        return{...item, quantity: item.quantity + 1}
                    }else{
                        return item
                    }
                }else{
                    return item
                }
            })
        } else {
            const newItem : CartGuitar = { ...actions.payload.item, quantity : 1}
            updateCart = [...state.cart, newItem]
        }
        return{
            ...state,
            cart: updateCart
        }
    }

    if(actions.type === 'remove-from-cart'){
        const delete_from_cart = state.cart.filter(data => data.id !== actions.payload.id)
        return{
            ...state,
            cart: delete_from_cart
        }
    }

    if(actions.type === 'decrease-quantity'){
        const updateCart = state.cart.map(data => {
            if (data.id === actions.payload.id && data.quantity > MIN_ITEMS) {
                return {
                    ...data,
                    quantity: data.quantity - 1
                }
            }
            return data;
        })
        return{
            ...state,
            cart:updateCart
        }
    }
    
    if(actions.type === 'increase-quantity'){
        const updateCart = state.cart.map(data => {
            if (data.id === actions.payload.id && data.quantity < MAX_ITEMS) {
                return {
                    ...data,
                    quantity: data.quantity + 1
                }
            }
            return data;
        })
        return{
            ...state,
            cart: updateCart
        }
    }

    if(actions.type === 'clear-cart'){
        return{
            ...state,
            cart: []
            
        }
    }

} 