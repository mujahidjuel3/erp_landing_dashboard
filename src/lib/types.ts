export interface Row { id: string }

export interface Product extends Row { name: string; category: string; stock: number; reorderLevel: number; cost: number; price: number; warehouse: string }
export interface Customer extends Row { name: string; contact: string; phone: string; city: string; balance: number; status: "Active" | "Inactive" }
export interface Supplier extends Row { name: string; contact: string; phone: string; city: string; payable: number; status: "Active" | "Inactive" }
export type OrderStatus = "Quotation" | "Confirmed" | "Delivered" | "Invoiced" | "Paid";
export interface SalesOrder extends Row { customer: string; date: string; items: number; total: number; status: OrderStatus }
export interface Invoice extends Row { customer: string; date: string; due: string; amount: number; status: "Paid" | "Unpaid" | "Overdue" }
export interface PurchaseOrder extends Row { supplier: string; date: string; expected: string; total: number; status: "Draft" | "Ordered" | "Received" | "Cancelled" }
export interface Lead extends Row { company: string; contact: string; value: number; stage: "New" | "Contacted" | "Proposal" | "Won" }
export interface Employee extends Row { name: string; department: string; designation: string; joined: string; salary: number; status: "Present" | "On leave" | "Absent" }
export interface Transaction extends Row { date: string; description: string; account: string; type: "Income" | "Expense"; amount: number }

export interface Database {
  products: Product[];
  customers: Customer[];
  suppliers: Supplier[];
  orders: SalesOrder[];
  invoices: Invoice[];
  purchases: PurchaseOrder[];
  leads: Lead[];
  employees: Employee[];
  transactions: Transaction[];
}
