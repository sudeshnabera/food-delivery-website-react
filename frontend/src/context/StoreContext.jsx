import { createContext, use, useState ,useEffect } from 'react';
import axiox from 'axios';
export const StoreContext = createContext(null)
const StoreContextProvider =(props)=>{
    const [cartItems, setCartItems] = useState({});
    const url = 'http://localhost:4000'
    const [token, setToken] = useState('');
    const [food_list, setFoodList] = useState([]);  
    const addToCart = async(itemId) => {
        
        if (!itemId) {
            console.warn("addToCart called with invalid itemId:", itemId);
            return;
        }

        if (!cartItems[itemId]) {
            setCartItems((prev) => ({
                ...prev,
                [itemId]: 1
            }));
        }else {
            setCartItems((prev) => ({
                ...prev,
                [itemId]: prev[itemId] + 1
                
            }));
        }
        if (token) {
            await axiox.post(url+"/api/cart/add",{itemId},
                {
                    headers:{token}
                }
            )
            
        }
    }
    const removeFromCart = async (itemId) => {
        if (!itemId) {
            console.warn("removeFromCart called with invalid itemId:", itemId);
            return;
        }
        setCartItems((prev) => ({
                ...prev,
                [itemId]: prev[itemId] - 1
            }));

        if (token) {
            await axiox.post(url+"/api/cart/remove",{itemId},
                {
                    headers:{token}
                }
            )
            
        }   
    }
    
 
    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                let itemInfo = food_list.find((food) => food._id === item);
                if (itemInfo) {
                    totalAmount += itemInfo.price * cartItems[item];
                } else {
                    console.warn(`Item with id ${item} not found in food_list`);
                }
            }
           
        }
        return totalAmount;
    }
    const fetchList = async () => {
        const responce = await axiox.get( `${url}/api/food/list`)
        if (responce.data.success) {
        setFoodList(responce.data.foodItems)
        } else {
        console.error('Failed to fetch list')
        }
    }

    const loadCartData = async (token) => {
         const responce = await axiox.post( `${url}/api/cart/items`,{},{
            headers:{token}
         })
         setCartItems(responce.data.cartItems)
    }
    useEffect(() => {
        async function loadData() {
            await fetchList();
            const storedToken = localStorage.getItem('token');
            if (storedToken) {
                setToken(storedToken);
                await loadCartData(storedToken)
            }
           
        }
        loadData();
    }, []);

    const contextValue={
        food_list,
        cartItems,
        setCartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        url,
        token,
        setToken
    }
    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    )
}
export default StoreContextProvider;