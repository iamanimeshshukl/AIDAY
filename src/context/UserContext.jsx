import React, { createContext, useState, useContext, useEffect } from 'react';
import { useSecurity } from './SecurityContext';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const { isUnlocked, encryptData, decryptData, addSecurityLog } = useSecurity();

  // Mem-state (only hydrated if vault is unlocked)
  const [periodLogs, setPeriodLogs] = useState([]);
  const [symptomLogs, setSymptomLogs] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [chatMessages, setChatMessages] = useState([]);
  const [forumPosts, setForumPosts] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  // Load static forum posts and marketplace catalog (these do not require encryption)
  const [publicForumPosts, setPublicForumPosts] = useState([
    {
      id: 1,
      title: "Tips for managing PCOS bloating?",
      content: "Hi everyone, I was recently diagnosed with PCOS and experience terrible bloating during my luteal phase. What dietary adjustments have worked for you?",
      anonymous: false,
      userAlias: "Sophia_92",
      category: "PCOS Support",
      likes: 14,
      replies: [
        { sender: "Emma_Care", text: "Spearmint tea twice a day changed everything for me! Also cutting down on dairy helped." },
        { sender: "Dr_Elena", text: "Adding magnesium glycinate and increasing fiber can significantly assist in fluid regulation." }
      ]
    },
    {
      id: 2,
      title: "First pregnancy checklist - advice needed!",
      content: "Just hit 12 weeks! What are the absolute essentials I need to prep for the second trimester?",
      anonymous: true,
      userAlias: "Anon_Lily_Bloom",
      category: "Pregnancy",
      likes: 22,
      replies: [
        { sender: "Grace_M", text: "Get a comfortable body pillow early, and start looking at prenatal classes. Congrats!" }
      ]
    }
  ]);

  // Sync state with encrypted local storage
  useEffect(() => {
    if (isUnlocked) {
      // Hydrate state from encrypted LocalStorage
      const loadSecureItem = (key, defaultVal) => {
        const raw = localStorage.getItem(key);
        if (raw) {
          try {
            const decrypted = decryptData(raw);
            return JSON.parse(decrypted);
          } catch (e) {
            console.error("Decryption hydrate error for " + key, e);
            return defaultVal;
          }
        }
        return defaultVal;
      };

      setPeriodLogs(loadSecureItem('aura_secure_periods', [
        { date: '2026-05-15', duration: 28, flow: 'medium' },
        { date: '2026-04-17', duration: 28, flow: 'light' }
      ]));
      setSymptomLogs(loadSecureItem('aura_secure_symptoms', []));
      setAppointments(loadSecureItem('aura_secure_appointments', []));
      setChatMessages(loadSecureItem('aura_secure_chat', [
        { sender: 'doctor', text: "Hello! Welcome to your secure health workspace. All logs shared here are end-to-end encrypted.", timestamp: "10:14 AM" }
      ]));
      setForumPosts(loadSecureItem('aura_secure_private_forums', []));
      setCart(loadSecureItem('aura_secure_cart', []));
      setOrders(loadSecureItem('aura_secure_orders', []));
      
      addSecurityLog("Secure logs hydrated into memory.");
    } else {
      // Clear sensitive memory states on lock
      setPeriodLogs([]);
      setSymptomLogs([]);
      setAppointments([]);
      setChatMessages([]);
      setForumPosts([]);
      setCart([]);
      setOrders([]);
    }
  }, [isUnlocked]);

  // Save changes to encrypted local storage
  const saveSecureItem = (key, value) => {
    if (isUnlocked) {
      const stringified = JSON.stringify(value);
      const encrypted = encryptData(stringified);
      localStorage.setItem(key, encrypted);
    }
  };

  // State Action Handlers
  const addPeriodLog = (log) => {
    const updated = [log, ...periodLogs];
    setPeriodLogs(updated);
    saveSecureItem('aura_secure_periods', updated);
    addSecurityLog("Logged cycle start: " + log.date);
  };

  const addSymptomLog = (log) => {
    const updated = [log, ...symptomLogs];
    setSymptomLogs(updated);
    saveSecureItem('aura_secure_symptoms', updated);
  };

  const addAppointment = (appt) => {
    const updated = [appt, ...appointments];
    setAppointments(updated);
    saveSecureItem('aura_secure_appointments', updated);
    addSecurityLog("Booked consultation with Dr. " + appt.doctorName);
  };

  const updateAppointments = (updatedAppts) => {
    setAppointments(updatedAppts);
    saveSecureItem('aura_secure_appointments', updatedAppts);
  };

  const sendChatMessage = (msg) => {
    const updated = [...chatMessages, msg];
    setChatMessages(updated);
    saveSecureItem('aura_secure_chat', updated);
  };

  const addPublicForumPost = (post) => {
    setPublicForumPosts([post, ...publicForumPosts]);
  };

  const addPrivateForumPost = (post) => {
    const updated = [post, ...forumPosts];
    setForumPosts(updated);
    saveSecureItem('aura_secure_private_forums', updated);
    addSecurityLog("Published encrypted anonymous forum topic.");
  };

  // Cart operations
  const addToCart = (product) => {
    let updated;
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      updated = cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
    } else {
      updated = [...cart, { ...product, quantity: 1 }];
    }
    setCart(updated);
    saveSecureItem('aura_secure_cart', updated);
  };

  const removeFromCart = (id) => {
    const updated = cart.filter(item => item.id !== id);
    setCart(updated);
    saveSecureItem('aura_secure_cart', updated);
  };

  const updateCartQty = (id, qty) => {
    const updated = cart.map(item => item.id === id ? { ...item, quantity: Math.max(1, qty) } : item);
    setCart(updated);
    saveSecureItem('aura_secure_cart', updated);
  };

  const checkoutCart = () => {
    if (cart.length === 0) return;
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const newOrder = {
      id: Date.now(),
      items: [...cart],
      total: total,
      date: new Date().toLocaleDateString()
    };
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    setCart([]);
    saveSecureItem('aura_secure_orders', updatedOrders);
    saveSecureItem('aura_secure_cart', []);
    addSecurityLog(`Completed order checkout. Total: $${total.toFixed(2)}`);
  };

  return (
    <UserContext.Provider value={{
      periodLogs,
      addPeriodLog,
      symptomLogs,
      addSymptomLog,
      appointments,
      addAppointment,
      updateAppointments,
      chatMessages,
      sendChatMessage,
      publicForumPosts,
      addPublicForumPost,
      forumPosts,
      addPrivateForumPost,
      cart,
      addToCart,
      removeFromCart,
      updateCartQty,
      checkoutCart,
      orders
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
