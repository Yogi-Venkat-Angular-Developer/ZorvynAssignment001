# 💼 Finance Dashboard UI

## 📌 Overview

This project is a modern and interactive **Finance Dashboard UI** built using React and Tailwind CSS. It allows users to visualize financial data, track transactions, and gain insights into spending behavior.

The goal of this project is to demonstrate **frontend development skills**, including UI design, component structuring, state management, and user experience.

---

## 🚀 Features

### 📊 Dashboard Overview

* Displays **Total Balance, Income, and Expenses**
* Dynamic calculations based on transaction data
* Smooth animated summary cards using **Framer Motion**

---

### 📈 Data Visualization

* **Line Chart (Recharts)**
  → Shows balance trends over time

* **Pie Chart (Recharts)**
  → Displays spending distribution by category

---

### 📋 Transactions Section

* Displays all transactions with:

  * Date
  * Category
  * Amount
  * Status (Credited / Debited)

* Features:

  * 🔍 Search by category
  * 🔽 Filter (All / Income / Expense)
  * 🎨 Color-coded amounts:

    * Green → Income (Credited)
    * Red → Expense (Debited)

---

### 🔐 Role-Based UI

* **Viewer**

  * Can only view data

* **Admin**

  * Can add new transactions
  * UI changes dynamically based on role

---

### 💡 Insights Section

* Displays:

  * Highest spending category
  * Simple financial observations based on data

---

### 🎬 Animations & UI Enhancements

* Implemented using **Framer Motion**

  * Smooth fade-in and slide animations
  * Hover scaling effects on cards

* Tailwind-based transitions:

  * Hover effects on table rows
  * Button animations (scale + opacity)
  * Smooth UI transitions

---

### 💾 Data Persistence

* Transactions are stored using **localStorage**
* Data remains available after page refresh

---

### 📱 Responsive Design

* Fully responsive layout using Tailwind CSS
* Works across:

  * Desktop
  * Tablet
  * Mobile devices

---

## 🛠️ Tech Stack

* **Frontend Framework:** React (Vite)
* **Styling:** Tailwind CSS (v4)
* **State Management:** Zustand
* **Charts:** Recharts
* **Animations:** Framer Motion
* **Icons:** Lucide React

---

## 🧠 State Management Approach

Zustand is used to manage:

* Transactions data
* User role (Admin / Viewer)
* Search input
* Filter selection

This ensures a **centralized and clean state flow** across components.

---

## ⚙️ How to Run the Project

```bash
npm install
npm run dev
```

Then open:
http://localhost:5173

```

---

## 🧪 Test Cases

### ✅ Functional Test Cases

1. Dashboard Calculations  
   - Verify balance = income - expenses  
   - Ensure values update dynamically  

2. Chart Rendering  
   - Line chart displays correct trend  
   - Pie chart reflects expense categories  

3. Transactions Table  
   - Displays correct data  
   - Colors match transaction type  

4. Search Functionality  
   - Filters transactions by category  
   - Case-insensitive search  

5. Filter Functionality  
   - "Income" shows only income  
   - "Expense" shows only expenses  
   - "All" shows all data  

6. Role-Based Access  
   - Viewer → cannot add transactions  
   - Admin → can add transactions  

7. Add Transaction  
   - New transaction appears instantly  
   - Stored in localStorage  

8. Data Persistence  
   - Refresh page → data remains  

---

### ✅ UI/UX Test Cases

1. Responsive Layout  
   - Works on mobile, tablet, desktop  

2. Empty State Handling  
   - No transactions → shows message  

3. Hover Effects  
   - Cards and rows animate smoothly  

4. Accessibility  
   - Text readable with proper contrast  

---

### ✅ Edge Cases

- No transactions available  
- Search returns no results  
- Invalid or empty data  
- Large number of transactions  

---

## 🎯 Design Decisions

- Used **dark theme** for modern UI and better readability  
- Applied **glassmorphism effects** for visual appeal  
- Chose **Zustand** for simplicity and scalability  
- Used **Recharts** for lightweight chart integration  

---

## 🔮 Future Improvements

- Edit/Delete transactions  
- Export data (CSV/JSON)  
- Authentication system  
- Backend integration (API)  
- Advanced analytics  

---

## 📌 Conclusion

This project demonstrates a complete frontend workflow including:
- UI design
- State management
- Data handling
- User interaction
- Performance optimization

It reflects a **clean, scalable, and user-friendly approach** to building modern web applications.
```
