import React, { createContext, useState } from "react";
import {
  createUser,
  editUser,
  fetchUserBudgets,
  fetchUserGoals,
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
      _id: null,
      name: "",
      email: "",
      // password: null,
      currency: "PKR",
      imageUri: null,
      balance: 0,
      income: 0,
      expense: 0,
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
  });

  // Getting initial data after signin or signup
  const fetchInitialData = async (email) => {
    await getDataAfterAuth(email);
  };

  const getDataAfterAuth = async (email) => {
    const userData = await getUserFromEmail(email);
    setData((prevData) => ({
      ...prevData,
      // user: userData.data,
      user: {
        _id: userData.data._id,
        name: userData.data.name,
        email: userData.data.email,
        currency: userData.data.currency,
        imageUri: userData.data.imageUri,
        balance: userData.data.balance,
        income: userData.data.income,
        expense: userData.data.expense,
      },
    }));
    // return userData;
  };

  // Get home page data
  const fetchHomePageData = async (id) => {
    fetchUserData(id);
    const transactions = await fetchUserTransactions(id);
    const transactionsData = transactions.data;
    const recentTransactions = transactionsData.filter(
      (transaction) => new Date(transaction.date) <= new Date()
    );
    const totalBalance = recentTransactions.reduce(
      (acc, transaction) =>
        transaction.type == "added"
          ? acc + transaction.amount
          : acc - transaction.amount,
      0
    );

    // Calculating the income and expense for the current month
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const currentMonthTransactions = recentTransactions.filter(
      (transaction) =>
        new Date(transaction.date).getMonth() == currentMonth &&
        new Date(transaction.date).getFullYear() == currentYear
    );

    const currentMonthIncome = parseFloat(
      currentMonthTransactions
        .reduce(
          (acc, transaction) =>
            transaction.type == "added" ? acc + transaction.amount : acc,
          0
        )
        .toFixed(2)
    );

    const currentMonthExpense = parseFloat(
      currentMonthTransactions
        .reduce(
          (acc, transaction) =>
            transaction.type == "deducted" ? acc + transaction.amount : acc,
          0
        )
        .toFixed(2)
    );

    const newUser = {
      ...data.user,
      balance: totalBalance,
      income: currentMonthIncome,
      expense: currentMonthExpense,
    };

    editUser(data.user._id, newUser);
    const upcomingTransactions = transactionsData.filter(
      (transaction) => new Date(transaction.date) > new Date()
    );

    setData((prevData) => ({
      ...prevData,
      user: newUser,
      recentTransactions,
      upcomingTransactions,
    }));
  };

  // Get user data
  const fetchUserData = async (id) => {
    const userData = await getUser(id);
    setData((prevData) => ({
      ...prevData,
      user: {
        _id: userData.data._id,
        name: userData.data.name,
        email: userData.data.email,
        currency: userData.data.currency,
        imageUri: userData.data.imageUri,
        balance: userData.data.balance,
        income: userData.data.income,
        expense: userData.data.expense,
      },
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
    try {
      const budgets = await fetchUserBudgets(id);
      const budgetsData = budgets.data;
      setData((prevData) => ({
        ...prevData,
        budget: budgetsData,
      }));
    } catch (error) {
      console.log(error);
    }
    try {
      const goals = await fetchUserGoals(id);
      const goalsData = goals.data;
      setData((prevData) => ({
        ...prevData,
        goals: goalsData,
      }));
    } catch (error) {
      console.log(error);
    }
  };

  const addUser = async (user) => {
    await createUser(user);
  };

  const addTransaction = async (transaction) => {
    const currentDate = new Date();
    const user_id = data.user._id;
    const transactionWithUserId = { ...transaction, user_id };
    const newTransaction = await createTransaction(transactionWithUserId);
    const transactionDate = new Date(newTransaction.data.date);
    console.log("New Transaction: ", transactionDate);

    if (transactionDate > currentDate) {
      // Add to upcomingTransactions if the transaction date is in the future
      setData((prevData) => ({
        ...prevData,
        upcomingTransactions: [
          ...prevData.upcomingTransactions,
          newTransaction.data,
        ],
      }));
    } else {
      // Add to recentTransactions if the transaction date is in the past or today
      setData((prevData) => ({
        ...prevData,
        recentTransactions: [
          ...prevData.recentTransactions,
          newTransaction.data,
        ],
      }));
    }
  };

  const addBudget = async (budget) => {
    const user_id = data.user._id;
    const budgetWithUserId = { ...budget, user_id };
    console.log("Budget with user ID: ", budgetWithUserId);
    const newBudget = await createBudget(budgetWithUserId);
    setData((prevData) => ({
      ...prevData,
      budget: [...prevData.budget, newBudget],
    }));
  };

  const addGoal = async (goal) => {
    const user_id = data.user._id;
    goal.user_id = user_id;
    const newGoal = await createGoal(goal);
    setData((prevData) => ({
      ...prevData,
      goals: [...prevData.goals, newGoal],
    }));
  };

  const updateGoal = async (goalId, amountToAdd) => {
    var goalToBeUpdated = data.goals.find((goal) => goal._id === goalId);
    goalToBeUpdated = {
      ...goalToBeUpdated,
      saved: goalToBeUpdated.saved + amountToAdd,
    };
    console.log("Goal to be updated: ", goalToBeUpdated);
    await editGoal(goalId, goalToBeUpdated);

    setData((prevData) => ({
      ...prevData,
      goals: prevData.goals.map((goal) =>
        goal._id === goalId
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
    const updatedUser = { ...data.user, [field]: value };
    setData((prevData) => ({
      ...prevData,
      user: updatedUser,
    }));
    editUser(data.user._id, updatedUser);
  };

  const deleteGoal = async (goalId) => {
    await removeGoal(goalId);
    setData((prevData) => ({
      ...prevData,
      goals: prevData.goals.filter((goal) => goal._id !== goalId),
    }));
  };

  const deleteBudget = async (budgetId) => {
    await removeBudget(budgetId);
    setData((prevData) => ({
      ...prevData,
      budget: prevData.budget.filter((budget) => budget._id !== budgetId),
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
        addTransaction,
        addBudget,
        addGoal,
        updateGoal,
        updateUserImage,
        updateUserField,
        deleteGoal,
        deleteBudget,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};
