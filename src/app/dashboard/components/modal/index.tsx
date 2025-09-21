"use client"
import styles from './styles.module.scss'
import { X } from 'lucide-react'
import { use } from 'react'
import { OrderContext } from '@/providers/order'
import { calculateTotalOrder } from '@/lib/helper'


export function ModalOrder(){

    const {onRequestClose, orders, finishOrder} = use(OrderContext)

    async function handleFinishOrder(){
       await finishOrder(orders[0].order_id)
    }

    return(
        <dialog className={styles.dialogContainer}>

            <section className={styles.dialogContent}>
                <button className={styles.dialogBack}>
                    <X size={40} color='#ff3f4b' onClick={onRequestClose}/>
                </button>

                <article className={styles.container}>
                    
                    <h2>Detalhes do pedido</h2>

                    <span className={styles.table}>
                        Mesa <b>{orders[0].orders.table}</b>
                    </span>

                    {orders[0].orders?.name &&
                        <span className={styles.name}>
                        <b> {orders[0].orders.name} </b>
                        </span>
                    }
                    
                    {orders.map( item => (
                        <section className={styles.item} key={item.id}>
                        <span >
                            Qtd: {item.amount} - <b>{item.products.name}</b> - R$ {parseFloat(item.products.price) * item.amount}
                        </span>
                        <span className={styles.description}>{item.products.description}</span>
                    </section>
                    ))}

                    <h3 className={styles.total}>Valor total: R$ {calculateTotalOrder(orders)}</h3>

                    <button className={styles.buttonOrder} onClick={handleFinishOrder}>
                        Concluir pedido
                    </button>

                </article>
            </section>

        </dialog>
    )
}