"use client"

import styles from "./Cart.module.css"
import { BaseUrlContext } from "@/app/(root)/layout"
import { useContext } from "react"

export default function Customer({cartId, customer, setPriceList, setActiveCustomer, closeDrawer}) {
    // For POS, simplified customer selection without admin API calls
    const {BASE_URL} = useContext(BaseUrlContext)
    
    function selectCustomer() {
        closeDrawer()
        setActiveCustomer(customer)
        console.log("Selected customer:", customer.id)
        // Simplified without customer groups and price lists for now
    }
    
    return (
        <div 
            onClick={selectCustomer} 
            className={styles.customerContainer} 
            key={customer.id}
        >
            {customer.first_name ? `${customer.first_name} ${customer.last_name}` : customer.email}
        </div>
    )
}