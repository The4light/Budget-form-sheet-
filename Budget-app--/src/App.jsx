import React, { useState } from 'react';
import { DollarSign, TrendingUp, PieChart, Target, AlertCircle, CheckCircle, Calendar, Wallet } from 'lucide-react';
import './App.css';

export default function SmartBudget() {
  const [step, setStep] = useState(1);
  const [unit, setUnit] = useState('month');
  const [incomePerUnit, setIncomePerUnit] = useState('');
  const [numberOfUnits, setNumberOfUnits] = useState('');
  const [spendingPerUnit, setSpendingPerUnit] = useState('');
  const [savingAmount, setSavingAmount] = useState('');
  const [error, setError] = useState('');
  const [results, setResults] = useState(null);

  const calculateResults = () => {
    const income = parseFloat(incomePerUnit);
    const units = parseFloat(numberOfUnits);
    const spending = parseFloat(spendingPerUnit);
    const saving = parseFloat(savingAmount);

    if (!income || !units || !spending) {
      setError('Please fill in all required fields');
      return;
    }

    const totalIncome = income * units;
    const totalSpending = spending * units;
    const balance = totalIncome - totalSpending;

    if (saving > balance) {
      setError(`You can't save ₦${saving.toFixed(2)} when your balance is only ₦${balance.toFixed(2)}`);
      return;
    }

    const finalBalance = balance - saving;
    const savingPerUnit = saving / units;

    setResults({
      totalIncome,
      totalSpending,
      balance,
      savingAmount: saving,
      savingPerUnit,
      finalBalance,
      spendingPercent: (totalSpending / totalIncome * 100).toFixed(1),
      savingsPercent: (saving / totalIncome * 100).toFixed(1),
      remainingPercent: (finalBalance / totalIncome * 100).toFixed(1)
    });
    setError('');
    setStep(5);
  };

  const handleNext = () => {
    setError('');
    if (step === 1 && (!incomePerUnit || !numberOfUnits)) {
      setError('Please enter your income details');
      return;
    }
    if (step === 2 && !spendingPerUnit) {
      setError('Please enter your spending amount');
      return;
    }
    if (step === 3) {
      const balance = (parseFloat(incomePerUnit) * parseFloat(numberOfUnits)) - (parseFloat(spendingPerUnit) * parseFloat(numberOfUnits));
      if (balance < 0) {
        setError('Warning: Your spending exceeds your income!');
      }
    }
    if (step === 4 && savingAmount) {
      calculateResults();
      return;
    }
    setStep(step + 1);
  };

  const reset = () => {
    setStep(1);
    setIncomePerUnit('');
    setNumberOfUnits('');
    setSpendingPerUnit('');
    setSavingAmount('');
    setError('');
    setResults(null);
  };

  return (
    <div className="budget-container">
      <div className="budget-wrapper">
        {/* Header */}
        <div className="budget-header">
          <div className="budget-logo">
            <div className="budget-logo-bg">
              <Wallet className="budget-logo-icon" />
            </div>
          </div>
          <h1 className="budget-title">SmartBudget AI</h1>
          <p className="budget-subtitle">Track your income, spending, and savings easily</p>
        </div>

        {/* Progress Bar */}
        <div className="progress-container">
          <div className="progress-labels">
            <span className="progress-step">Step {step} of 5</span>
            <span className="progress-percent">{Math.min((step / 5) * 100, 100)}%</span>
          </div>
          <div className="progress-bar-bg">
            <div 
              className="progress-bar-fill"
              style={{ width: `${Math.min((step / 5) * 100, 100)}%` }}
            />
          </div>
        </div>

        {/* Main Card */}
        <div className="main-card">
          {/* Step 1: Income Data */}
          {step === 1 && (
            <div className="step-content">
              <div className="step-header">
                <DollarSign className="step-icon" />
                <h2 className="step-title">Income Information</h2>
              </div>
              
              <div>
                <label className="input-label">Income Time Unit</label>
                <div className="unit-grid">
                  {['day', 'week', 'month'].map((u) => (
                    <button
                      key={u}
                      onClick={() => setUnit(u)}
                      className={`unit-button ${unit === u ? 'unit-button-active' : 'unit-button-inactive'}`}
                    >
                      {u}ly
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="input-label">Income per {unit}</label>
                <input
                  type="number"
                  value={incomePerUnit}
                  onChange={(e) => setIncomePerUnit(e.target.value)}
                  placeholder="e.g., 50000"
                  className="input-field"
                />
              </div>

              <div>
                <label className="input-label">Number of {unit}s to track</label>
                <input
                  type="number"
                  value={numberOfUnits}
                  onChange={(e) => setNumberOfUnits(e.target.value)}
                  placeholder={unit === 'day' ? '30' : unit === 'week' ? '4' : '12'}
                  className="input-field"
                />
              </div>
            </div>
          )}

          {/* Step 2: Spending Data */}
          {step === 2 && (
            <div className="step-content">
              <div className="step-header">
                <TrendingUp className="step-icon" />
                <h2 className="step-title">Spending Information</h2>
              </div>

              <div className="info-box">
                <p className="info-label">Your total income for {numberOfUnits} {unit}(s):</p>
                <p className="info-value">
                  ₦{(parseFloat(incomePerUnit || 0) * parseFloat(numberOfUnits || 0)).toLocaleString()}
                </p>
              </div>

              <div>
                <label className="input-label">Spending per {unit}</label>
                <input
                  type="number"
                  value={spendingPerUnit}
                  onChange={(e) => setSpendingPerUnit(e.target.value)}
                  placeholder="e.g., 35000"
                  className="input-field"
                />
              </div>
            </div>
          )}

          {/* Step 3: Balance Preview */}
          {step === 3 && (
            <div className="step-content">
              <div className="step-header">
                <PieChart className="step-icon" />
                <h2 className="step-title">Balance Overview</h2>
              </div>

              {(() => {
                const totalIncome = parseFloat(incomePerUnit) * parseFloat(numberOfUnits);
                const totalSpending = parseFloat(spendingPerUnit) * parseFloat(numberOfUnits);
                const balance = totalIncome - totalSpending;

                return (
                  <div className="balance-grid">
                    <div className="balance-card balance-income">
                      <p className="balance-label">Total Income</p>
                      <p className="balance-value">₦{totalIncome.toLocaleString()}</p>
                    </div>

                    <div className="balance-card balance-spending">
                      <p className="balance-label balance-label-spending">Total Spending</p>
                      <p className="balance-value">₦{totalSpending.toLocaleString()}</p>
                    </div>

                    <div className={`balance-card ${balance >= 0 ? 'balance-positive' : 'balance-negative'}`}>
                      <div className="balance-header-with-icon">
                        {balance >= 0 ? <CheckCircle className="balance-icon" /> : <AlertCircle className="balance-icon balance-icon-negative" />}
                        <p className="balance-label">Remaining Balance</p>
                      </div>
                      <p className={`balance-value ${balance >= 0 ? '' : 'balance-value-negative'}`}>
                        ₦{balance.toLocaleString()}
                      </p>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* Step 4: Savings Goal */}
          {step === 4 && (
            <div className="step-content">
              <div className="step-header">
                <Target className="step-icon" />
                <h2 className="step-title">Savings Goal</h2>
              </div>

              {(() => {
                const balance = (parseFloat(incomePerUnit) * parseFloat(numberOfUnits)) - (parseFloat(spendingPerUnit) * parseFloat(numberOfUnits));
                return (
                  <>
                    <div className="info-box">
                      <p className="info-label">Available to save:</p>
                      <p className="info-value">₦{balance.toLocaleString()}</p>
                    </div>

                    <div>
                      <label className="input-label">How much do you want to save?</label>
                      <input
                        type="number"
                        value={savingAmount}
                        onChange={(e) => setSavingAmount(e.target.value)}
                        placeholder={`Max: ${balance.toFixed(0)}`}
                        className="input-field"
                      />
                    </div>

                    {savingAmount && parseFloat(savingAmount) <= balance && (
                      <div className="savings-preview">
                        <p className="savings-preview-label">You'll have after saving:</p>
                        <p className="savings-preview-value">
                          ₦{(balance - parseFloat(savingAmount)).toLocaleString()}
                        </p>
                        <p className="savings-preview-detail">
                          Save ₦{(parseFloat(savingAmount) / parseFloat(numberOfUnits)).toLocaleString()} per {unit}
                        </p>
                      </div>
                    )}
                  </>
                );
              })()}
            </div>
          )}

          {/* Step 5: Results */}
          {step === 5 && results && (
            <div className="step-content">
              <div className="step-header">
                <CheckCircle className="step-icon" />
                <h2 className="step-title">Your Budget Summary</h2>
              </div>

              <div className="results-grid">
                <div className="result-card result-income">
                  <p className="result-label">Total Income</p>
                  <p className="result-value">₦{results.totalIncome.toLocaleString()}</p>
                </div>

                <div className="result-card result-spending">
                  <p className="result-label result-label-spending">Total Spending</p>
                  <p className="result-value">₦{results.totalSpending.toLocaleString()}</p>
                  <p className="result-detail result-detail-spending">{results.spendingPercent}% of income</p>
                </div>

                <div className="result-card result-savings">
                  <p className="result-label result-label-savings">Total Savings</p>
                  <p className="result-value">₦{results.savingAmount.toLocaleString()}</p>
                  <p className="result-detail result-detail-savings">{results.savingsPercent}% of income</p>
                </div>

                <div className="result-card result-balance">
                  <p className="result-label result-label-balance">Final Balance</p>
                  <p className="result-value">₦{results.finalBalance.toLocaleString()}</p>
                  <p className="result-detail result-detail-balance">{results.remainingPercent}% of income</p>
                </div>
              </div>

              <div className="saving-plan">
                <p className="saving-plan-header">💡 Saving Plan</p>
                <p className="saving-plan-text">
                  Save <span className="saving-plan-highlight">₦{results.savingPerUnit.toLocaleString()}</span> per {unit} 
                  to reach your goal of <span className="saving-plan-highlight">₦{results.savingAmount.toLocaleString()}</span>
                </p>
              </div>

              <button
                onClick={reset}
                className="button-primary button-full"
              >
                Start New Budget
              </button>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="error-message">
              <AlertCircle className="error-icon" />
              <p className="error-text">{error}</p>
            </div>
          )}

          {/* Navigation Buttons */}
          {step < 5 && (
            <div className="nav-buttons">
              {step > 1 && (
                <button
                  onClick={() => setStep(step - 1)}
                  className="button-secondary"
                >
                  Back
                </button>
              )}
              <button
                onClick={handleNext}
                className="button-primary"
              >
                {step === 4 ? 'Calculate Budget' : 'Next'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}