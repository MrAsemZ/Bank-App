import { useState, useEffect } from 'react'
import './App.css'

const INITIAL_ACCOUNTS = [
  {
    id: 1,
    customerName: "Israa Othman",
    accountNumber: "123456",
    accountType: "Savings"
  },
  {
    id: 2,
    customerName: "Ahmad Zahran",
    accountNumber: "987654",
    accountType: "Student accounts"
  },
  {
    id: 3,
    customerName: "Sara Ahmed",
    accountNumber: "112233",
    accountType: "Current"
  },
  {
    id: 4,
    customerName: "Mohammed Ali",
    accountNumber: "445566",
    accountType: "Business"
  }
]

function Header() {
  return (
    <header className="bank-header">
      <h1>Bank App</h1>
    </header>
  )
}

function Footer() {
  return (
    <footer className="bank-footer">
      <p>&copy; 2024 Bank App. All rights reserved.</p>
    </footer>
  )
}

function AccountCard({ account, onDelete }) {
  return (
    <div className="account-card">
      <div className="account-info">
        <h3>{account.customerName}</h3>
        <p className="account-number">Account: {account.accountNumber}</p>
        <p className="account-type">{account.accountType}</p>
      </div>
      <button
        className="delete-btn"
        onClick={() => onDelete(account.id)}
        aria-label={`Delete account for ${account.customerName}`}
      >
        Delete
      </button>
    </div>
  )
}

function AccountList({ accounts, onDelete }) {
  return (
    <div className="accounts-grid">
      {accounts.map(account => (
        <AccountCard key={account.id} account={account} onDelete={onDelete} />
      ))}
    </div>
  )
}

function AccountForm({ onAdd }) {
  const [formData, setFormData] = useState({
    customerName: '',
    accountNumber: '',
    accountType: 'Savings'
  })

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.customerName || !formData.accountNumber) return

    onAdd(formData)
    setFormData({ customerName: '', accountNumber: '', accountType: 'Savings' })
  }

  return (
    <form className="account-form" onSubmit={handleSubmit}>
      <h2>Add New Account</h2>
      <div className="form-group">
        <label htmlFor="customerName">Customer Name</label>
        <input
          type="text"
          id="customerName"
          name="customerName"
          value={formData.customerName}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="accountNumber">Account Number</label>
        <input
          type="text"
          id="accountNumber"
          name="accountNumber"
          value={formData.accountNumber}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="accountType">Account Type</label>
        <select
          id="accountType"
          name="accountType"
          value={formData.accountType}
          onChange={handleChange}
        >
          <option value="Savings">Savings</option>
          <option value="Current">Current</option>
          <option value="Student accounts">Student accounts</option>
          <option value="Business">Business</option>
        </select>
      </div>
      <button type="submit" className="submit-btn">Add Account</button>
    </form>
  )
}

function Main({ accounts, numberOfAccounts, onAddAccount, onDeleteAccount }) {
  return (
    <main className="bank-main">
      <div className="accounts-summary">
        <h2>Accounts Overview</h2>
        <p className="account-count">Total Accounts: {numberOfAccounts}</p>
      </div>
      <AccountList accounts={accounts} onDelete={onDeleteAccount} />
      <AccountForm onAdd={onAddAccount} />
    </main>
  )
}

function Home({ accounts, numberOfAccounts, onAddAccount, onDeleteAccount }) {
  return (
    <div className="bank-app">
      <Header />
      <Main
        accounts={accounts}
        numberOfAccounts={numberOfAccounts}
        onAddAccount={onAddAccount}
        onDeleteAccount={onDeleteAccount}
      />
      <Footer />
    </div>
  )
}

function App() {
  const [accounts, setAccounts] = useState(() => {
    const saved = localStorage.getItem('bankAccounts')
    if (saved) {
      try {
        return JSON.parse(saved)
      } catch {
        return INITIAL_ACCOUNTS
      }
    }
    return INITIAL_ACCOUNTS
  })

  const [numberOfAccounts, setNumberOfAccounts] = useState(() => {
    const saved = localStorage.getItem('bankNumberOfAccounts')
    if (saved) {
      try {
        return parseInt(saved, 10)
      } catch {
        return INITIAL_ACCOUNTS.length
      }
    }
    return INITIAL_ACCOUNTS.length
  })

  useEffect(() => {
    localStorage.setItem('bankAccounts', JSON.stringify(accounts))
  }, [accounts])

  useEffect(() => {
    localStorage.setItem('bankNumberOfAccounts', numberOfAccounts.toString())
  }, [numberOfAccounts])

  const handleAddAccount = (newAccount) => {
    const newId = accounts.length > 0 ? Math.max(...accounts.map(a => a.id)) + 1 : 1
    const accountWithId = { ...newAccount, id: newId }
    setAccounts(prev => [...prev, accountWithId])
    setNumberOfAccounts(prev => prev + 1)
  }

  const handleDeleteAccount = (id) => {
    setAccounts(prev => prev.filter(account => account.id !== id))
    setNumberOfAccounts(prev => prev - 1)
  }

  return (
    <Home
      accounts={accounts}
      numberOfAccounts={numberOfAccounts}
      onAddAccount={handleAddAccount}
      onDeleteAccount={handleDeleteAccount}
    />
  )
}

export default App