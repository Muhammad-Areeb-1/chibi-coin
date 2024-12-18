import React, { createContext, useState } from "react";
import {
  createUser,
  editUser,
  fetchUserNotifications,
  fetchUserTransactions,
  getUser,
  getUserFromEmail,
} from "../../api/services/userService";
import { createBudget, removeBudget } from "../../api/services/budgetService";
import { createTransaction } from "../../api/services/transactionService";
import {
  createGoal,
  editGoal,
  removeGoal,
} from "../../api/services/goalService";

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [data, setData] = useState({
    user: {
      name: "",
      email: "",
      // password: null,
      currency: "PKR",
      imageUri: null,
    },
    budget: [
      // {
      //   id: 1,
      //   name: "Food",
      //   amount: 500,
      //   spent: 300,
      //   duration: "Month",
      //   categories: ["Food and Drinks"],
      //   date: new Date(),
      //   startDate: null,
      //   endDate: null,
      // },
      // {
      //   id: 2,
      //   name: "Fun",
      //   amount: 10000,
      //   spent: 5000,
      //   duration: "Year",
      //   categories: ["Entertainment"],
      //   date: new Date(),
      //   startDate: null,
      //   endDate: null,
      // },
    ],
    goals: [
      // {
      //   id: 1,
      //   name: "Car",
      //   target: 500000,
      //   saved: 150000,
      //   desiredDate: new Date(),
      // },
      // {
      //   id: 2,
      //   name: "Bike",
      //   target: 100000,
      //   saved: 50000,
      //   desiredDate: new Date(),
      // },
    ],
    balance: 0,
    income: 0,
    expense: 0,
    recentTransactions: [
      // {
      //   id: 1,
      //   name: "Grocery",
      //   amount: 50.75,
      //   type: "deducted",
      //   currency: "USD",
      // },
      // { id: 2, name: "Salary", amount: 1200.0, type: "added", currency: "USD" },
      // {
      //   id: 3,
      //   name: "Internet Bill",
      //   amount: 60.0,
      //   type: "deducted",
      //   currency: "PKR",
      // },
    ],
    upcomingTransactions: [
      // {
      //   id: Date.now(), // Generate unique ID
      //   name: newTransaction.name,
      //   amount: newTransaction.amount,
      //   currency: newTransaction.currency,
      //   type: newTransaction.type,
      //   date: newTransaction.date,
      //   notes: newTransaction.notes,
      //   category: newTransaction.category,
      //   isRecurring: newTransaction.isRecurring,
      //   frequency: newTransaction.frequency,
      //   startDate: newTransaction.startDate,
      //   endDate: newTransaction.endDate,
      // },
      // {
      //   id: 2,
      //   name: "Car Insurance",
      //   amount: 200.0,
      //   date: "2024-12-05",
      //   currency: "PKR",
      // },
    ],
    notifications: [
      // { id: 1, title: "Welcome", details: "Welcome to Chibi-Coin!" },
      // {
      //   id: 2,
      //   title: "Budget Alert",
      //   details: "You have exceeded your budget for Food.",
      // },
      // {
      //   id: 3,
      //   title: "Goal Achieved",
      //   details: "Congratulations! You have achieved your Bike goal.",
      // },
    ],
    balanceHistory: [
      // { date: "2023-01-01", balance: 1000 },
      // { date: "2023-02-01", balance: 1200 },
      // { date: "2023-03-01", balance: 1100 },
      // { date: "2023-04-01", balance: 1300 },
      // { date: "2023-05-01", balance: 1250 },
    ],
  });

  // Getting initial data after signin or signup
  const fetchInitialData = async (email) => {
    // Fetch user data
    const userData = await getDataAfterAuth(email);

    // Fetch transactions data
    const transactionsData = await fetchUserTransactions(id);
    const recentTransactions = transactionsData.filter(
      (transaction) => transaction.date > new Date()
    );
    const upcomingTransactions = transactionsData.filter(
      (transaction) => transaction.date <= new Date()
    );

    // Add fetched data to state
    setData({
      user: userData,
      recentTransactions,
      upcomingTransactions,
    });
  };

  const getDataAfterAuth = async (email) => {
    const userData = await getUserFromEmail(email);
    return userData;
  };

  // Get home page data
  const fetchHomePageData = async (id) => {
    fetchUserData(id);
    const transactionsData = await fetchUserTransactions(id);
    setData({
      recentTransactions: transactionsData.filter(
        (transaction) => transaction.date > new Date()
      ),
      upcomingTransactions: transactionsData.filter(
        (transaction) => transaction.date <= new Date()
      ),
    });
  };

  // Get user data
  const fetchUserData = async (id) => {
    const userData = await getUser(id);
    setData((prevData) => ({
      ...prevData,
      user: userData,
    }));
  };

  // Get user's notifications
  const fetchNotificationsData = async (id) => {
    const notificationsData = await fetchUserNotifications(id);
    setData((prevData) => ({
      ...prevData,
      notifications: notificationsData,
    }));
  };

  // Get user's budgets and goals
  const fetchBudgetsGoalsData = async (id) => {
    const budgetsData = await fetchUserBudgets(id);
    const goalsData = await fetchUserGoals(id);
    setData((prevData) => ({
      ...prevData,
      budget: budgetsData,
      goals: goalsData,
    }));
  };

  const addUser = async (user) => {
    const newUser = await createUser(user);
  };

  const addTransaction = async (transaction) => {
    const currentDate = new Date();
    const newTransaction = await createTransaction(transaction);
    const transactionDate = new Date(newTransaction.date);

    if (transactionDate > currentDate) {
      // Add to upcomingTransactions if the transaction date is in the future
      setData((prevData) => ({
        ...prevData,
        upcomingTransactions: [
          ...prevData.upcomingTransactions,
          newTransaction,
        ],
      }));
    } else {
      // Add to recentTransactions if the transaction date is in the past or today
      setData((prevData) => ({
        ...prevData,
        recentTransactions: [...prevData.recentTransactions, newTransaction],
      }));
    }
  };

  const addBudget = async (budget) => {
    const newBudget = await createBudget(budget);
    setData((prevData) => ({
      ...prevData,
      budget: [...prevData.budget, newBudget],
    }));
  };

  const addGoal = async (goal) => {
    const newGoal = await createGoal(goal);
    setData((prevData) => ({
      ...prevData,
      goals: [...prevData.goals, newGoal],
    }));
  };

  const updateGoal = async (goalId, amountToAdd) => {
    var goalToBeUpdated = data.goals.find((goal) => goal.id === goalId);
    goalToBeUpdated.saved += amountToAdd;

    await editGoal(goalId, goalToBeUpdated);

    setData((prevData) => ({
      ...prevData,
      goals: prevData.goals.map((goal) =>
        goal.id === goalId
          ? {
              ...goal,
              saved: parseFloat((goal.saved + amountToAdd).toFixed(2)),
            }
          : goal
      ),
    }));
  };

  const updateUserImage = (imageUri) => {
    setData((prevData) => ({
      ...prevData,
      user: {
        ...prevData.user,
        imageUri,
      },
    }));
  };

  const updateUserField = (field, value) => {
    setData((prevData) => ({
      ...prevData,
      user: {
        ...prevData.user,
        [field]: value,
      },
    }));
    editUser(data.user.id, data.user);
  };

  const deleteGoal = async (goalId) => {
    await removeGoal(goalId);
    setData((prevData) => ({
      ...prevData,
      goals: prevData.goals.filter((goal) => goal.id !== goalId),
    }));
  };

  const deleteBudget = async (budgetId) => {
    await removeBudget(budgetId);
    setData((prevData) => ({
      ...prevData,
      budget: prevData.budget.filter((budget) => budget.id !== budgetId),
    }));
  };

  return (
    <DataContext.Provider
      value={{
        data,
        setData,
        fetchInitialData,
        fetchHomePageData,
        fetchUserData,
        fetchNotificationsData,
        fetchBudgetsGoalsData,
        getDataAfterAuth,
        addUser,
        addBudget,
        addGoal,
        updateGoal,
        updateUserImage,
        updateUserField,
        addTransaction,
        deleteGoal,
        deleteBudget,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};
