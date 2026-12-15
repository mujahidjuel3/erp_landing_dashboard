import type { Database } from "./types";

/** Demo data. Replace with API calls (see providers/data-provider.tsx). */
export const seed: Database = {
  "customers": [
    {
      "id": "CUS-101",
      "name": "Padma Traders",
      "contact": "Rahim Uddin",
      "phone": "01X00-000101",
      "city": "Dhaka",
      "balance": 42000,
      "status": "Active"
    },
    {
      "id": "CUS-102",
      "name": "Meghna Distribution",
      "contact": "Nusrat Jahan",
      "phone": "01X00-000102",
      "city": "Chattogram",
      "balance": 18500,
      "status": "Active"
    },
    {
      "id": "CUS-103",
      "name": "Jamuna Retail",
      "contact": "Kamal Hossain",
      "phone": "01X00-000103",
      "city": "Rajshahi",
      "balance": 76500,
      "status": "Active"
    },
    {
      "id": "CUS-104",
      "name": "Surma Enterprise",
      "contact": "Farzana Akter",
      "phone": "01X00-000104",
      "city": "Sylhet",
      "balance": 9800,
      "status": "Active"
    },
    {
      "id": "CUS-105",
      "name": "Karnaphuli Stores",
      "contact": "Tanvir Ahmed",
      "phone": "01X00-000105",
      "city": "Chattogram",
      "balance": 0,
      "status": "Active"
    },
    {
      "id": "CUS-106",
      "name": "Teesta Mart",
      "contact": "Sadia Islam",
      "phone": "01X00-000106",
      "city": "Rangpur",
      "balance": 0,
      "status": "Inactive"
    },
    {
      "id": "CUS-107",
      "name": "Rupsha Suppliers",
      "contact": "Imran Kabir",
      "phone": "01X00-000107",
      "city": "Khulna",
      "balance": 124000,
      "status": "Active"
    },
    {
      "id": "CUS-108",
      "name": "Buriganga Electronics",
      "contact": "Mehedi Hasan",
      "phone": "01X00-000108",
      "city": "Dhaka",
      "balance": 0,
      "status": "Active"
    },
    {
      "id": "CUS-109",
      "name": "Kirtonkhola Agency",
      "contact": "Laboni Sarkar",
      "phone": "01X00-000109",
      "city": "Barishal",
      "balance": 42000,
      "status": "Active"
    },
    {
      "id": "CUS-110",
      "name": "Brahmaputra House",
      "contact": "Arif Chowdhury",
      "phone": "01X00-000110",
      "city": "Mymensingh",
      "balance": 124000,
      "status": "Active"
    },
    {
      "id": "CUS-111",
      "name": "Gomoti Corner",
      "contact": "Shirin Sultana",
      "phone": "01X00-000111",
      "city": "Cumilla",
      "balance": 0,
      "status": "Inactive"
    },
    {
      "id": "CUS-112",
      "name": "Titas Wholesale",
      "contact": "Rakib Mia",
      "phone": "01X00-000112",
      "city": "Brahmanbaria",
      "balance": 124000,
      "status": "Active"
    }
  ],
  "suppliers": [
    {
      "id": "SUP-201",
      "name": "Delta Components",
      "contact": "Sabbir Rahman",
      "phone": "01X00-000201",
      "city": "Dhaka",
      "payable": 215000,
      "status": "Active"
    },
    {
      "id": "SUP-202",
      "name": "Eastern Cables Ltd",
      "contact": "Moushumi Das",
      "phone": "01X00-000202",
      "city": "Narayanganj",
      "payable": 88000,
      "status": "Active"
    },
    {
      "id": "SUP-203",
      "name": "Sonali Packaging",
      "contact": "Jahid Alam",
      "phone": "01X00-000203",
      "city": "Gazipur",
      "payable": 0,
      "status": "Active"
    },
    {
      "id": "SUP-204",
      "name": "Northern Power Systems",
      "contact": "Ayesha Siddika",
      "phone": "01X00-000204",
      "city": "Bogura",
      "payable": 142500,
      "status": "Active"
    },
    {
      "id": "SUP-205",
      "name": "Bay Imports",
      "contact": "Fahim Reza",
      "phone": "01X00-000205",
      "city": "Chattogram",
      "payable": 367000,
      "status": "Active"
    },
    {
      "id": "SUP-206",
      "name": "Shapla Furniture Works",
      "contact": "Nadia Haque",
      "phone": "01X00-000206",
      "city": "Savar",
      "payable": 54000,
      "status": "Active"
    }
  ],
  "products": [
    {
      "id": "PRD-1001",
      "name": "LED Monitor 24 inch",
      "category": "Electronics",
      "stock": 78,
      "reorderLevel": 15,
      "cost": 14200,
      "price": 17500,
      "warehouse": "Dhaka central"
    },
    {
      "id": "PRD-1002",
      "name": "Mechanical Keyboard",
      "category": "Accessories",
      "stock": 6,
      "reorderLevel": 15,
      "cost": 2600,
      "price": 3450,
      "warehouse": "Chattogram depot"
    },
    {
      "id": "PRD-1003",
      "name": "Wireless Mouse",
      "category": "Accessories",
      "stock": 46,
      "reorderLevel": 15,
      "cost": 650,
      "price": 950,
      "warehouse": "Gazipur store"
    },
    {
      "id": "PRD-1004",
      "name": "Laser Printer",
      "category": "Electronics",
      "stock": 135,
      "reorderLevel": 15,
      "cost": 18500,
      "price": 22900,
      "warehouse": "Dhaka central"
    },
    {
      "id": "PRD-1005",
      "name": "Office Chair",
      "category": "Furniture",
      "stock": 3,
      "reorderLevel": 15,
      "cost": 6800,
      "price": 8900,
      "warehouse": "Chattogram depot"
    },
    {
      "id": "PRD-1006",
      "name": "Work Desk 4 ft",
      "category": "Furniture",
      "stock": 41,
      "reorderLevel": 15,
      "cost": 7400,
      "price": 9800,
      "warehouse": "Gazipur store"
    },
    {
      "id": "PRD-1007",
      "name": "Cat6 Cable 305 m",
      "category": "Networking",
      "stock": 85,
      "reorderLevel": 15,
      "cost": 8900,
      "price": 11200,
      "warehouse": "Dhaka central"
    },
    {
      "id": "PRD-1008",
      "name": "8 Port Switch",
      "category": "Networking",
      "stock": 47,
      "reorderLevel": 15,
      "cost": 1700,
      "price": 2350,
      "warehouse": "Chattogram depot"
    },
    {
      "id": "PRD-1009",
      "name": "UPS 1200 VA",
      "category": "Power",
      "stock": 0,
      "reorderLevel": 15,
      "cost": 7200,
      "price": 8800,
      "warehouse": "Gazipur store"
    },
    {
      "id": "PRD-1010",
      "name": "Voltage Stabilizer",
      "category": "Power",
      "stock": 132,
      "reorderLevel": 15,
      "cost": 3900,
      "price": 4950,
      "warehouse": "Dhaka central"
    },
    {
      "id": "PRD-1011",
      "name": "A4 Paper Ream",
      "category": "Stationery",
      "stock": 39,
      "reorderLevel": 15,
      "cost": 430,
      "price": 520,
      "warehouse": "Chattogram depot"
    },
    {
      "id": "PRD-1012",
      "name": "Toner Cartridge",
      "category": "Stationery",
      "stock": 9,
      "reorderLevel": 15,
      "cost": 2100,
      "price": 2800,
      "warehouse": "Gazipur store"
    },
    {
      "id": "PRD-1013",
      "name": "Webcam 1080p",
      "category": "Accessories",
      "stock": 55,
      "reorderLevel": 15,
      "cost": 2300,
      "price": 3200,
      "warehouse": "Dhaka central"
    },
    {
      "id": "PRD-1014",
      "name": "Wi-Fi Router",
      "category": "Networking",
      "stock": 81,
      "reorderLevel": 15,
      "cost": 2800,
      "price": 3600,
      "warehouse": "Chattogram depot"
    }
  ],
  "orders": [
    {
      "id": "SO-2060",
      "customer": "Padma Traders",
      "date": "2026-12-14",
      "items": 11,
      "total": 339000,
      "status": "Quotation"
    },
    {
      "id": "SO-2059",
      "customer": "Teesta Mart",
      "date": "2026-12-14",
      "items": 10,
      "total": 49000,
      "status": "Confirmed"
    },
    {
      "id": "SO-2058",
      "customer": "Gomoti Corner",
      "date": "2026-12-13",
      "items": 10,
      "total": 317000,
      "status": "Confirmed"
    },
    {
      "id": "SO-2057",
      "customer": "Surma Enterprise",
      "date": "2026-12-13",
      "items": 7,
      "total": 43000,
      "status": "Delivered"
    },
    {
      "id": "SO-2056",
      "customer": "Kirtonkhola Agency",
      "date": "2026-12-12",
      "items": 4,
      "total": 41000,
      "status": "Quotation"
    },
    {
      "id": "SO-2055",
      "customer": "Meghna Distribution",
      "date": "2026-12-12",
      "items": 9,
      "total": 86000,
      "status": "Invoiced"
    },
    {
      "id": "SO-2054",
      "customer": "Rupsha Suppliers",
      "date": "2026-12-11",
      "items": 5,
      "total": 232000,
      "status": "Paid"
    },
    {
      "id": "SO-2053",
      "customer": "Titas Wholesale",
      "date": "2026-12-11",
      "items": 3,
      "total": 294000,
      "status": "Delivered"
    },
    {
      "id": "SO-2052",
      "customer": "Karnaphuli Stores",
      "date": "2026-12-10",
      "items": 2,
      "total": 310000,
      "status": "Invoiced"
    },
    {
      "id": "SO-2051",
      "customer": "Brahmaputra House",
      "date": "2026-12-10",
      "items": 5,
      "total": 304000,
      "status": "Paid"
    },
    {
      "id": "SO-2050",
      "customer": "Jamuna Retail",
      "date": "2026-12-09",
      "items": 14,
      "total": 367000,
      "status": "Paid"
    },
    {
      "id": "SO-2049",
      "customer": "Buriganga Electronics",
      "date": "2026-12-09",
      "items": 3,
      "total": 70000,
      "status": "Confirmed"
    },
    {
      "id": "SO-2048",
      "customer": "Padma Traders",
      "date": "2026-12-08",
      "items": 10,
      "total": 310000,
      "status": "Paid"
    },
    {
      "id": "SO-2047",
      "customer": "Teesta Mart",
      "date": "2026-12-08",
      "items": 11,
      "total": 114000,
      "status": "Invoiced"
    },
    {
      "id": "SO-2046",
      "customer": "Gomoti Corner",
      "date": "2026-12-07",
      "items": 6,
      "total": 67000,
      "status": "Paid"
    },
    {
      "id": "SO-2045",
      "customer": "Surma Enterprise",
      "date": "2026-12-07",
      "items": 9,
      "total": 382000,
      "status": "Paid"
    },
    {
      "id": "SO-2044",
      "customer": "Kirtonkhola Agency",
      "date": "2026-12-06",
      "items": 2,
      "total": 306000,
      "status": "Delivered"
    },
    {
      "id": "SO-2043",
      "customer": "Meghna Distribution",
      "date": "2026-12-06",
      "items": 1,
      "total": 334000,
      "status": "Paid"
    },
    {
      "id": "SO-2042",
      "customer": "Rupsha Suppliers",
      "date": "2026-12-05",
      "items": 4,
      "total": 272000,
      "status": "Paid"
    },
    {
      "id": "SO-2041",
      "customer": "Titas Wholesale",
      "date": "2026-12-05",
      "items": 11,
      "total": 290000,
      "status": "Paid"
    }
  ],
  "invoices": [
    {
      "id": "INV-3050",
      "customer": "Padma Traders",
      "date": "2026-12-14",
      "due": "2026-12-28",
      "amount": 121000,
      "status": "Unpaid"
    },
    {
      "id": "INV-3049",
      "customer": "Buriganga Electronics",
      "date": "2026-12-14",
      "due": "2026-12-28",
      "amount": 210000,
      "status": "Paid"
    },
    {
      "id": "INV-3048",
      "customer": "Jamuna Retail",
      "date": "2026-12-13",
      "due": "2026-12-27",
      "amount": 92000,
      "status": "Unpaid"
    },
    {
      "id": "INV-3047",
      "customer": "Brahmaputra House",
      "date": "2026-11-05",
      "due": "2026-11-19",
      "amount": 131000,
      "status": "Overdue"
    },
    {
      "id": "INV-3046",
      "customer": "Karnaphuli Stores",
      "date": "2026-12-12",
      "due": "2026-12-26",
      "amount": 161000,
      "status": "Paid"
    },
    {
      "id": "INV-3045",
      "customer": "Titas Wholesale",
      "date": "2026-12-12",
      "due": "2026-12-26",
      "amount": 248000,
      "status": "Paid"
    },
    {
      "id": "INV-3044",
      "customer": "Rupsha Suppliers",
      "date": "2026-11-08",
      "due": "2026-11-22",
      "amount": 128000,
      "status": "Overdue"
    },
    {
      "id": "INV-3043",
      "customer": "Meghna Distribution",
      "date": "2026-12-11",
      "due": "2026-12-25",
      "amount": 104000,
      "status": "Paid"
    },
    {
      "id": "INV-3042",
      "customer": "Kirtonkhola Agency",
      "date": "2026-12-10",
      "due": "2026-12-24",
      "amount": 88000,
      "status": "Unpaid"
    },
    {
      "id": "INV-3041",
      "customer": "Surma Enterprise",
      "date": "2026-12-10",
      "due": "2026-12-24",
      "amount": 75000,
      "status": "Paid"
    },
    {
      "id": "INV-3040",
      "customer": "Gomoti Corner",
      "date": "2026-12-09",
      "due": "2026-12-23",
      "amount": 215000,
      "status": "Paid"
    },
    {
      "id": "INV-3039",
      "customer": "Teesta Mart",
      "date": "2026-11-13",
      "due": "2026-11-27",
      "amount": 58000,
      "status": "Overdue"
    },
    {
      "id": "INV-3038",
      "customer": "Padma Traders",
      "date": "2026-12-08",
      "due": "2026-12-22",
      "amount": 190000,
      "status": "Paid"
    },
    {
      "id": "INV-3037",
      "customer": "Buriganga Electronics",
      "date": "2026-12-08",
      "due": "2026-12-22",
      "amount": 211000,
      "status": "Paid"
    }
  ],
  "purchases": [
    {
      "id": "PO-4030",
      "supplier": "Delta Components",
      "date": "2026-12-13",
      "expected": "2026-12-27",
      "total": 154000,
      "status": "Draft"
    },
    {
      "id": "PO-4029",
      "supplier": "Eastern Cables Ltd",
      "date": "2026-12-12",
      "expected": "2026-12-26",
      "total": 71000,
      "status": "Ordered"
    },
    {
      "id": "PO-4028",
      "supplier": "Sonali Packaging",
      "date": "2026-12-11",
      "expected": "2026-12-25",
      "total": 324000,
      "status": "Ordered"
    },
    {
      "id": "PO-4027",
      "supplier": "Northern Power Systems",
      "date": "2026-12-10",
      "expected": "2026-12-24",
      "total": 183000,
      "status": "Received"
    },
    {
      "id": "PO-4026",
      "supplier": "Bay Imports",
      "date": "2026-12-09",
      "expected": "2026-12-23",
      "total": 298000,
      "status": "Received"
    },
    {
      "id": "PO-4025",
      "supplier": "Shapla Furniture Works",
      "date": "2026-12-08",
      "expected": "2026-12-22",
      "total": 283000,
      "status": "Ordered"
    },
    {
      "id": "PO-4024",
      "supplier": "Delta Components",
      "date": "2026-12-07",
      "expected": "2026-12-21",
      "total": 205000,
      "status": "Received"
    },
    {
      "id": "PO-4023",
      "supplier": "Eastern Cables Ltd",
      "date": "2026-12-06",
      "expected": "2026-12-20",
      "total": 259000,
      "status": "Cancelled"
    },
    {
      "id": "PO-4022",
      "supplier": "Sonali Packaging",
      "date": "2026-12-05",
      "expected": "2026-12-19",
      "total": 177000,
      "status": "Received"
    },
    {
      "id": "PO-4021",
      "supplier": "Northern Power Systems",
      "date": "2026-12-04",
      "expected": "2026-12-18",
      "total": 341000,
      "status": "Received"
    }
  ],
  "leads": [
    {
      "id": "LD-501",
      "company": "Shurma Textiles",
      "contact": "Hasib Karim",
      "value": 320000,
      "stage": "New"
    },
    {
      "id": "LD-502",
      "company": "Metro Clinic",
      "contact": "Dr. Rumana Ali",
      "value": 185000,
      "stage": "New"
    },
    {
      "id": "LD-503",
      "company": "Greenfield School",
      "contact": "Anis Mahmud",
      "value": 460000,
      "stage": "Contacted"
    },
    {
      "id": "LD-504",
      "company": "Skyline Developers",
      "contact": "Priya Saha",
      "value": 780000,
      "stage": "Proposal"
    },
    {
      "id": "LD-505",
      "company": "Harbor Logistics",
      "contact": "Zubair Khan",
      "value": 240000,
      "stage": "Contacted"
    },
    {
      "id": "LD-506",
      "company": "Nokshi Fashion",
      "contact": "Tahmina Begum",
      "value": 150000,
      "stage": "Won"
    },
    {
      "id": "LD-507",
      "company": "Uttara Foods",
      "contact": "Masud Parvez",
      "value": 520000,
      "stage": "Proposal"
    }
  ],
  "employees": [
    {
      "id": "EMP-011",
      "name": "Ayesha Rahman",
      "department": "Management",
      "designation": "Operations manager",
      "joined": "2021-01-10",
      "salary": 125000,
      "status": "Present"
    },
    {
      "id": "EMP-012",
      "name": "Sajid Hasan",
      "department": "Sales",
      "designation": "Sales executive",
      "joined": "2022-02-11",
      "salary": 42000,
      "status": "Present"
    },
    {
      "id": "EMP-013",
      "name": "Mitu Akter",
      "department": "Accounts",
      "designation": "Senior accountant",
      "joined": "2023-03-12",
      "salary": 68000,
      "status": "Present"
    },
    {
      "id": "EMP-014",
      "name": "Rafiq Islam",
      "department": "Warehouse",
      "designation": "Store keeper",
      "joined": "2024-04-13",
      "salary": 32000,
      "status": "Present"
    },
    {
      "id": "EMP-015",
      "name": "Nabila Chowdhury",
      "department": "HR",
      "designation": "HR officer",
      "joined": "2025-05-14",
      "salary": 55000,
      "status": "On leave"
    },
    {
      "id": "EMP-016",
      "name": "Shakil Ahmed",
      "department": "Sales",
      "designation": "Territory manager",
      "joined": "2021-06-15",
      "salary": 72000,
      "status": "Present"
    },
    {
      "id": "EMP-017",
      "name": "Tania Sultana",
      "department": "Purchase",
      "designation": "Purchase officer",
      "joined": "2022-07-16",
      "salary": 48000,
      "status": "Present"
    },
    {
      "id": "EMP-018",
      "name": "Jubayer Alam",
      "department": "IT",
      "designation": "System engineer",
      "joined": "2023-08-17",
      "salary": 78000,
      "status": "Absent"
    },
    {
      "id": "EMP-019",
      "name": "Parvin Nahar",
      "department": "Accounts",
      "designation": "Accounts assistant",
      "joined": "2024-01-18",
      "salary": 36000,
      "status": "Present"
    },
    {
      "id": "EMP-020",
      "name": "Monir Hossain",
      "department": "Warehouse",
      "designation": "Delivery supervisor",
      "joined": "2025-02-10",
      "salary": 34000,
      "status": "Present"
    }
  ],
  "transactions": [
    {
      "id": "TXN-6090",
      "date": "2026-12-14",
      "description": "Payment from Padma Traders",
      "account": "Bank",
      "type": "Income",
      "amount": 186000
    },
    {
      "id": "TXN-6089",
      "date": "2026-12-13",
      "description": "Office rent, December",
      "account": "Bank",
      "type": "Expense",
      "amount": 95000
    },
    {
      "id": "TXN-6088",
      "date": "2026-12-12",
      "description": "Payment to Delta Components",
      "account": "Bank",
      "type": "Expense",
      "amount": 140000
    },
    {
      "id": "TXN-6087",
      "date": "2026-12-11",
      "description": "Counter sales",
      "account": "Cash",
      "type": "Income",
      "amount": 48500
    },
    {
      "id": "TXN-6086",
      "date": "2026-12-10",
      "description": "Electricity bill",
      "account": "Mobile banking",
      "type": "Expense",
      "amount": 18400
    },
    {
      "id": "TXN-6085",
      "date": "2026-12-09",
      "description": "Payment from Surma Enterprise",
      "account": "Mobile banking",
      "type": "Income",
      "amount": 72000
    },
    {
      "id": "TXN-6084",
      "date": "2026-12-08",
      "description": "Courier charges",
      "account": "Cash",
      "type": "Expense",
      "amount": 6200
    },
    {
      "id": "TXN-6083",
      "date": "2026-12-07",
      "description": "Payment from Jamuna Retail",
      "account": "Bank",
      "type": "Income",
      "amount": 210000
    },
    {
      "id": "TXN-6082",
      "date": "2026-12-06",
      "description": "Internet subscription",
      "account": "Bank",
      "type": "Expense",
      "amount": 8500
    },
    {
      "id": "TXN-6081",
      "date": "2026-12-05",
      "description": "Payment to Bay Imports",
      "account": "Bank",
      "type": "Expense",
      "amount": 175000
    },
    {
      "id": "TXN-6080",
      "date": "2026-12-04",
      "description": "Service fee received",
      "account": "Cash",
      "type": "Income",
      "amount": 26000
    },
    {
      "id": "TXN-6079",
      "date": "2026-12-03",
      "description": "Staff refreshment",
      "account": "Cash",
      "type": "Expense",
      "amount": 4300
    }
  ]
};

export const monthly = [
  { month: "Jul", revenue: 2150000, expense: 1620000 },
  { month: "Aug", revenue: 2380000, expense: 1710000 },
  { month: "Sep", revenue: 2290000, expense: 1805000 },
  { month: "Oct", revenue: 2760000, expense: 1930000 },
  { month: "Nov", revenue: 3040000, expense: 2085000 },
  { month: "Dec", revenue: 1890000, expense: 1240000 },
];
