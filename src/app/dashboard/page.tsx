import { Orders } from "./components/orders";
import { api } from "@/services/api";
import { getCookiesServer } from "@/lib/cookieServer";
import { OrderProps } from "@/lib/order.type";


async function getOrders(): Promise<OrderProps[] | []>{
    try{

        const token =  await getCookiesServer()

        const response =  await api.get("/orders", {
            headers:{
                Authorization: `Bearer ${token}`
            }
        })

        return response.data || []

    }catch(err){
        console.log(err)
        return[]
    }
}

export default async function Dashboard(){

    const orders = await getOrders()

   
    return(
        <>
            <Orders orders={orders}/>
        </>
    )
}