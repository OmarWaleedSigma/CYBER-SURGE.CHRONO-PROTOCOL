// Storage and Account Manager for CYBER-SURGE
// Manages per-account resources, unlocked chassis, career stats, and isolated campaign saves.

const ACCOUNTS_STORAGE_KEY = 'cyber_registered_accounts';

export function getRegisteredAccounts() {
  try {
    return JSON.parse(localStorage.getItem(ACCOUNTS_STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

export function saveRegisteredAccounts(accounts) {
  try {
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts));
  } catch (err) {
    console.error('Failed to save accounts:', err);
  }
}

export function registerAccount(username, password) {
  const cleanUser = (username || '').trim();
  const cleanPass = (password || '').trim();

  if (!cleanUser) {
    return { success: false, message: 'USERNAME REQUIRED' };
  }
  if (cleanUser.length < 2) {
    return { success: false, message: 'USERNAME MUST BE AT LEAST 2 CHARACTERS' };
  }

  const accounts = getRegisteredAccounts();
  const lowerUser = cleanUser.toLowerCase();

  // Reserved admin names
  if (lowerUser === 'admin' || lowerUser === 'omaradmin') {
    return { success: false, message: 'NAME RESERVED FOR ROOT CLEARANCE' };
  }

  if (accounts[lowerUser]) {
    return { success: false, message: 'ACCOUNT ALREADY REGISTERED. PLEASE LOGIN.' };
  }

  accounts[lowerUser] = {
    username: cleanUser,
    password: cleanPass,
    coins: 0,
    gems: 0,
    bossesDefeated: 0,
    unlockedShips: [],
    selectedChar: 'vanguard',
    savedCampaign: null,
    createdAt: Date.now()
  };

  saveRegisteredAccounts(accounts);
  return { success: true, account: accounts[lowerUser] };
}

export function authenticateAccount(username, password) {
  const cleanUser = (username || '').trim();
  const cleanPass = (password || '').trim();

  if (!cleanUser) {
    return { success: false, message: 'ENTER USERNAME' };
  }

  const lowerUser = cleanUser.toLowerCase();
  const accounts = getRegisteredAccounts();
  const acc = accounts[lowerUser];

  if (!acc) {
    return { success: false, message: 'ACCOUNT NOT FOUND. PLEASE SIGN UP FIRST.' };
  }

  if (acc.password && acc.password !== cleanPass) {
    return { success: false, message: 'INVALID SECURITY PASSWORD' };
  }

  return { success: true, account: acc };
}

export function saveAccountData(username, data) {
  const cleanUser = (username || '').trim();
  if (!cleanUser) return;

  const lowerUser = cleanUser.toLowerCase();
  const accounts = getRegisteredAccounts();

  if (!accounts[lowerUser]) {
    // If not registered yet, create lightweight profile
    accounts[lowerUser] = {
      username: cleanUser,
      password: '',
      coins: 0,
      gems: 0,
      bossesDefeated: 0,
      unlockedShips: [],
      selectedChar: 'vanguard',
      savedCampaign: null
    };
  }

  accounts[lowerUser] = {
    ...accounts[lowerUser],
    ...data
  };

  saveRegisteredAccounts(accounts);
}

export function loadAccountData(username) {
  const cleanUser = (username || '').trim();
  if (!cleanUser) return null;
  const accounts = getRegisteredAccounts();
  return accounts[cleanUser.toLowerCase()] || null;
}
