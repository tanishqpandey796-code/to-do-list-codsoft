// Keys used to store tasks, daily templates, streak, and theme in Local Storage
const STORAGE_KEY = "todo_list_tasks";
const DAILY_TEMPLATES_KEY = "todo_list_daily_templates";
const STREAK_STORAGE_KEY = "todo_list_daily_streak";
const THEME_STORAGE_KEY = "todo_list_theme";
const USER_NAME_KEY = "todo_list_user_name";
const ACCOUNTS_KEY = "todo_list_accounts";
const SESSION_KEY = "todo_list_session";
const DEFAULT_USER_NAME = "Genelia";
const DEFAULT_DEMO_ACCOUNT = {
  name: "Genelia",
  email: "genelia@daylist.app",
  password: "123456",
};

const CATEGORIES = ["Personal", "School", "Projects", "Work", "Shopping", "Other"];
const PRIORITIES = ["Low", "Medium", "High"];

// Auth DOM elements (Page 1)
const authScreenEl = document.getElementById("auth-screen");
const appScreenEl = document.getElementById("app-screen");
const authThemeToggleBtn = document.getElementById("auth-theme-toggle");
const loginForm = document.getElementById("login-form");
const loginEmailInput = document.getElementById("login-email");
const loginPasswordInput = document.getElementById("login-password");
const toggleLoginPasswordBtn = document.getElementById("toggle-login-password");
const rememberMeInput = document.getElementById("remember-me");
const forgotPasswordBtn = document.getElementById("forgot-password-btn");
const loginMessage = document.getElementById("login-message");
const showSignupBtn = document.getElementById("show-signup-btn");
const demoLoginBtn = document.getElementById("demo-login-btn");

const signupForm = document.getElementById("signup-form");
const signupNameInput = document.getElementById("signup-name");
const signupEmailInput = document.getElementById("signup-email");
const signupPasswordInput = document.getElementById("signup-password");
const toggleSignupPasswordBtn = document.getElementById("toggle-signup-password");
const signupMessage = document.getElementById("signup-message");
const showLoginBtn = document.getElementById("show-login-btn");

const forgotForm = document.getElementById("forgot-form");
const resetEmailInput = document.getElementById("reset-email");
const resetPasswordInput = document.getElementById("reset-password");
const forgotMessage = document.getElementById("forgot-message");
const forgotBackBtn = document.getElementById("forgot-back-btn");

// DOM elements (Page 2)
const brandResetBtn = document.getElementById("brand-reset-btn");
const navDailyBtn = document.getElementById("nav-daily-btn");
const navWeeklyBtn = document.getElementById("nav-weekly-btn");
const logoutBtn = document.getElementById("logout-btn");
const userProfileBtn = document.getElementById("user-profile-btn");
const userAvatarEl = document.getElementById("user-avatar");
const userNameDisplayEl = document.getElementById("user-name-display");
const userNameForm = document.getElementById("user-name-form");
const userNameInput = document.getElementById("user-name-input");
const userNameCancelBtn = document.getElementById("user-name-cancel");
const currentDateEl = document.getElementById("current-date");
const greetingTitleEl = document.getElementById("greeting-title");
const dashboardSummaryEl = document.getElementById("dashboard-summary");
const searchToggleBtn = document.getElementById("search-toggle-btn");
const themeToggleBtn = document.getElementById("theme-toggle");
const quickAddBtn = document.getElementById("quick-add-btn");
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const categoryInput = document.getElementById("category-input");
const priorityInput = document.getElementById("priority-input");
const dueDateInput = document.getElementById("due-date-input");
const dueTimeInput = document.getElementById("due-time-input");
const formMessage = document.getElementById("form-message");
const searchInput = document.getElementById("search-input");
const pendingCountEl = document.getElementById("pending-count");
const completedCountEl = document.getElementById("completed-count");
const progressPercentEl = document.getElementById("progress-percent");
const progressFillEl = document.getElementById("progress-fill");
const todayProgressNoteEl = document.getElementById("today-progress-note");
const streakCountEl = document.getElementById("streak-count");
const streakUnitEl = document.getElementById("streak-unit");
const streakNoteEl = document.getElementById("streak-note");
const listHeadingEl = document.getElementById("list-heading");
const motivationTextEl = document.getElementById("motivation-text");
const filterButtons = document.querySelectorAll(".btn-filter");
const categoryFilterButtons = document.querySelectorAll(".btn-category-filter");
const tasksViewEl = document.getElementById("tasks-view");
const taskList = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");

// Daily Work DOM elements
const dailyWorkSection = document.getElementById("daily-work-section");
const dailyForm = document.getElementById("daily-form");
const dailyInput = document.getElementById("daily-input");
const dailyCategoryInput = document.getElementById("daily-category-input");
const dailyPriorityInput = document.getElementById("daily-priority-input");
const dailyMessage = document.getElementById("daily-message");
const dailyTemplateList = document.getElementById("daily-template-list");
const dailyEmptyState = document.getElementById("daily-empty-state");

// Weekly Performance DOM elements
const weeklySection = document.getElementById("weekly-performance-section");
const weeklyRangeLabelEl = document.getElementById("weekly-range-label");
const prevWeekBtn = document.getElementById("prev-week-btn");
const thisWeekBtn = document.getElementById("this-week-btn");
const nextWeekBtn = document.getElementById("next-week-btn");
const weeklyCompletedCountEl = document.getElementById("weekly-completed-count");
const weeklyPendingCountEl = document.getElementById("weekly-pending-count");
const weeklyPercentEl = document.getElementById("weekly-percent");
const weeklyProgressFillEl = document.getElementById("weekly-progress-fill");
const weeklyComparisonEl = document.getElementById("weekly-comparison");
const weeklyBarChartEl = document.getElementById("weekly-bar-chart");
const weeklyDailySummaryEl = document.getElementById("weekly-daily-summary");
const weeklyCategoryListEl = document.getElementById("weekly-category-list");

// Application state
let tasks = loadTasks();
let dailyTemplates = loadDailyTemplates();
let dailyStreak = loadStreak();
let userName = loadUserName();
let currentFilter = "all"; // "all" | "pending" | "completed"
let currentCategory = "all"; // "all" | category name
let searchQuery = "";
let editingTaskId = null;
let editingTemplateId = null;
let selectedWeekOffset = 0; // 0 = current week, -1 = previous week, +1 = next week
let currentView = "tasks"; // "tasks" | "weekly"

// Preserve existing categories and map legacy "Study" cleanly to "School"
function normalizeCategory(category) {
  if (category === "Study") return "School";
  return CATEGORIES.includes(category) ? category : "Personal";
}

// Get local date string in YYYY-MM-DD format
function getTodayDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Get local date string offset by days (e.g. -1 for yesterday, +1 for tomorrow)
function getOffsetDateString(daysOffset) {
  const now = new Date();
  const target = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + daysOffset
  );
  return getTodayDateString(target);
}

// Get current local time in HH:MM format
function getCurrentTimeString(date = new Date()) {
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

// Load tasks from Local Storage safely
function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed
      .filter(
        (task) =>
          task &&
          typeof task === "object" &&
          typeof task.text === "string" &&
          task.text.trim() !== ""
      )
      .map((task) => {
        const isCompleted = Boolean(task.completed);
        const fallbackDate =
          (typeof task.dailyDate === "string" && task.dailyDate) ||
          (typeof task.dueDate === "string" && task.dueDate) ||
          getTodayDateString();

        return {
          id: task.id ? String(task.id) : createTaskId(),
          text: task.text.trim(),
          completed: isCompleted,
          category: normalizeCategory(task.category),
          priority: PRIORITIES.includes(task.priority) ? task.priority : "Medium",
          dueDate: typeof task.dueDate === "string" ? task.dueDate : "",
          dueTime: typeof task.dueTime === "string" ? task.dueTime : "",
          dailyTemplateId:
            typeof task.dailyTemplateId === "string" ? task.dailyTemplateId : "",
          dailyDate: typeof task.dailyDate === "string" ? task.dailyDate : "",
          createdDate:
            typeof task.createdDate === "string" && task.createdDate
              ? task.createdDate
              : fallbackDate,
          completedDate: isCompleted
            ? typeof task.completedDate === "string" && task.completedDate
              ? task.completedDate
              : fallbackDate
            : "",
        };
      });
  } catch (error) {
    console.error("Could not load tasks from Local Storage:", error);
    return [];
  }
}

// Save tasks to Local Storage
function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Could not save tasks to Local Storage:", error);
  }
}

// Load daily recurring task templates from Local Storage safely
function loadDailyTemplates() {
  try {
    const saved = localStorage.getItem(DAILY_TEMPLATES_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed
      .filter(
        (tpl) =>
          tpl &&
          typeof tpl === "object" &&
          typeof tpl.text === "string" &&
          tpl.text.trim() !== ""
      )
      .map((tpl) => ({
        id: tpl.id ? String(tpl.id) : createTaskId("tpl"),
        text: tpl.text.trim(),
        category: normalizeCategory(tpl.category),
        priority: PRIORITIES.includes(tpl.priority) ? tpl.priority : "Medium",
        paused: Boolean(tpl.paused),
        lastGeneratedDate:
          typeof tpl.lastGeneratedDate === "string" ? tpl.lastGeneratedDate : "",
      }));
  } catch (error) {
    console.error("Could not load daily templates from Local Storage:", error);
    return [];
  }
}

// Save daily recurring task templates to Local Storage
function saveDailyTemplates() {
  try {
    localStorage.setItem(DAILY_TEMPLATES_KEY, JSON.stringify(dailyTemplates));
  } catch (error) {
    console.error("Could not save daily templates to Local Storage:", error);
  }
}

// Load Daily Work streak state from Local Storage safely
function loadStreak() {
  try {
    const saved = localStorage.getItem(STREAK_STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : null;
    if (!parsed || typeof parsed !== "object") {
      return { count: 0, lastCompletedDate: "", previousCompletedDate: "" };
    }
    return {
      count: Number.isFinite(parsed.count) && parsed.count >= 0 ? parsed.count : 0,
      lastCompletedDate:
        typeof parsed.lastCompletedDate === "string" ? parsed.lastCompletedDate : "",
      previousCompletedDate:
        typeof parsed.previousCompletedDate === "string"
          ? parsed.previousCompletedDate
          : "",
    };
  } catch (error) {
    console.error("Could not load streak from Local Storage:", error);
    return { count: 0, lastCompletedDate: "", previousCompletedDate: "" };
  }
}

// Save Daily Work streak state to Local Storage
function saveStreak() {
  try {
    localStorage.setItem(STREAK_STORAGE_KEY, JSON.stringify(dailyStreak));
  } catch (error) {
    console.error("Could not save streak to Local Storage:", error);
  }
}

// Reset streak if at least one full day passed without completing Daily Work
function evaluateStreakForNewDay(todayStr = getTodayDateString()) {
  const yesterdayStr = getOffsetDateString(-1);
  if (
    dailyStreak.count > 0 &&
    dailyStreak.lastCompletedDate !== todayStr &&
    dailyStreak.lastCompletedDate !== yesterdayStr
  ) {
    dailyStreak.count = 0;
    dailyStreak.previousCompletedDate = "";
    saveStreak();
  }
}

// Update streak when today's Daily Work tasks are completed or unchecked
function updateTodayStreak(todayStr = getTodayDateString()) {
  const yesterdayStr = getOffsetDateString(-1);
  const todayDailyTasks = tasks.filter(
    (task) => task.dailyTemplateId && task.dailyDate === todayStr
  );

  const allCompletedToday =
    todayDailyTasks.length > 0 && todayDailyTasks.every((task) => task.completed);

  if (allCompletedToday) {
    if (dailyStreak.lastCompletedDate !== todayStr) {
      dailyStreak.previousCompletedDate = dailyStreak.lastCompletedDate;
      dailyStreak.count =
        dailyStreak.lastCompletedDate === yesterdayStr
          ? dailyStreak.count + 1
          : 1;
      dailyStreak.lastCompletedDate = todayStr;
      saveStreak();
    }
  } else if (dailyStreak.lastCompletedDate === todayStr) {
    // Revert today's increment if user unchecks a daily task on the same day
    dailyStreak.count = Math.max(0, dailyStreak.count - 1);
    dailyStreak.lastCompletedDate = dailyStreak.previousCompletedDate || "";
    dailyStreak.previousCompletedDate = "";
    saveStreak();
  }
}

// Ensure every active daily template has one fresh pending task for today
function syncDailyTasksForDate(todayStr = getTodayDateString()) {
  let tasksChanged = false;
  let templatesChanged = false;

  dailyTemplates.forEach((template) => {
    if (template.paused) {
      return;
    }

    const alreadyExistsForToday = tasks.some(
      (task) =>
        task.dailyTemplateId === template.id && task.dailyDate === todayStr
    );

    if (template.lastGeneratedDate === todayStr || alreadyExistsForToday) {
      if (template.lastGeneratedDate !== todayStr) {
        template.lastGeneratedDate = todayStr;
        templatesChanged = true;
      }
      return;
    }

    tasks.unshift({
      id: createTaskId(),
      text: template.text,
      completed: false,
      category: template.category,
      priority: template.priority,
      dueDate: todayStr,
      dueTime: "",
      dailyTemplateId: template.id,
      dailyDate: todayStr,
      createdDate: todayStr,
      completedDate: "",
    });

    template.lastGeneratedDate = todayStr;
    tasksChanged = true;
    templatesChanged = true;
  });

  if (tasksChanged) saveTasks();
  if (templatesChanged) saveDailyTemplates();
}

// Apply light or dark theme to both Auth screen and Dashboard
function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-theme", isDark);

  [themeToggleBtn, authThemeToggleBtn].forEach((btn) => {
    if (!btn) return;
    btn.textContent = isDark ? "\u2600" : "\u263E";
    btn.setAttribute("aria-pressed", String(isDark));
    btn.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
    btn.title = isDark ? "Switch to light mode" : "Switch to dark mode";
  });
}

// Load saved theme preference
function loadTheme() {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    return savedTheme === "dark" ? "dark" : "light";
  } catch (error) {
    console.error("Could not load theme from Local Storage:", error);
    return "light";
  }
}

// Save theme preference
function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    console.error("Could not save theme to Local Storage:", error);
  }
}

// Load saved user name safely
function loadUserName() {
  try {
    const savedName = localStorage.getItem(USER_NAME_KEY);
    return savedName && savedName.trim() ? savedName.trim() : DEFAULT_USER_NAME;
  } catch (error) {
    console.error("Could not load user name from Local Storage:", error);
    return DEFAULT_USER_NAME;
  }
}

// Save user name to Local Storage
function saveUserName(name) {
  try {
    localStorage.setItem(USER_NAME_KEY, name);
  } catch (error) {
    console.error("Could not save user name to Local Storage:", error);
  }
}

// Update Welcome greeting and sidebar user badge
function updateUserGreeting() {
  if (greetingTitleEl) {
    greetingTitleEl.textContent = `Welcome, ${userName}! \u2728`;
  }
  if (userNameDisplayEl) {
    userNameDisplayEl.textContent = userName;
  }
  if (userAvatarEl) {
    userAvatarEl.textContent = userName.charAt(0).toUpperCase();
  }
}

// Set current date and greeting in header
function updateHeaderDate() {
  const now = new Date();
  if (currentDateEl) {
    currentDateEl.textContent = now.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  }

  updateUserGreeting();
}

// --- Authentication Helpers (Page 1 <-> Page 2) ---
function loadAccounts() {
  try {
    const saved = localStorage.getItem(ACCOUNTS_KEY);
    const parsed = saved ? JSON.parse(saved) : null;
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.filter(
        (acc) =>
          acc &&
          typeof acc.email === "string" &&
          typeof acc.password === "string"
      );
    }
  } catch (error) {
    console.error("Could not load accounts:", error);
  }
  const seeded = [{ ...DEFAULT_DEMO_ACCOUNT }];
  saveAccounts(seeded);
  return seeded;
}

function saveAccounts(accounts) {
  try {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch (error) {
    console.error("Could not save accounts:", error);
  }
}

function getSafeSessionStorage() {
  try {
    return typeof sessionStorage !== "undefined" ? sessionStorage : null;
  } catch (error) {
    return null;
  }
}

function loadActiveSession() {
  try {
    const remembered = localStorage.getItem(SESSION_KEY);
    if (remembered) {
      const parsed = JSON.parse(remembered);
      if (parsed && typeof parsed.email === "string") return parsed;
    }
  } catch (error) {
    console.error("Could not read remembered session:", error);
  }

  try {
    const store = getSafeSessionStorage();
    const active = store ? store.getItem(SESSION_KEY) : null;
    if (active) {
      const parsed = JSON.parse(active);
      if (parsed && typeof parsed.email === "string") return parsed;
    }
  } catch (error) {
    console.error("Could not read active session:", error);
  }
  return null;
}

function saveSession(user, rememberMe) {
  const payload = JSON.stringify({
    name: user.name,
    email: user.email,
  });
  try {
    const store = getSafeSessionStorage();
    if (rememberMe) {
      localStorage.setItem(SESSION_KEY, payload);
      if (store) store.removeItem(SESSION_KEY);
    } else {
      localStorage.removeItem(SESSION_KEY);
      if (store) store.setItem(SESSION_KEY, payload);
    }
  } catch (error) {
    console.error("Could not save session:", error);
  }
}

function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
    const store = getSafeSessionStorage();
    if (store) store.removeItem(SESSION_KEY);
  } catch (error) {
    console.error("Could not clear session:", error);
  }
}

function setAuthMessage(el, text, isSuccess = false) {
  if (!el) return;
  el.textContent = text;
  el.classList.toggle("success", Boolean(isSuccess));
}

function setAuthMode(mode) {
  if (loginForm) loginForm.hidden = mode !== "login";
  if (signupForm) signupForm.hidden = mode !== "signup";
  if (forgotForm) forgotForm.hidden = mode !== "forgot";
  setAuthMessage(loginMessage, "");
  setAuthMessage(signupMessage, "");
  setAuthMessage(forgotMessage, "");
}

function showAuthScreen(mode = "login") {
  if (authScreenEl) authScreenEl.hidden = false;
  if (appScreenEl) appScreenEl.hidden = true;
  setAuthMode(mode);
}

function enterApp(user) {
  if (user && typeof user.name === "string" && user.name.trim()) {
    userName = user.name.trim();
    saveUserName(userName);
  }
  if (authScreenEl) authScreenEl.hidden = true;
  if (appScreenEl) appScreenEl.hidden = false;

  updateHeaderDate();
  evaluateStreakForNewDay();
  syncDailyTasksForDate();
  updateTodayStreak();
  render();
}

function togglePasswordVisibility(inputEl, btnEl) {
  if (!inputEl || !btnEl) return;
  const showText = inputEl.type === "password";
  inputEl.type = showText ? "text" : "password";
  btnEl.setAttribute("aria-label", showText ? "Hide password" : "Show password");
  btnEl.title = showText ? "Hide password" : "Show password";
}

// Show or clear friendly messages
function setMessage(text) {
  formMessage.textContent = text;
}

function setDailyMessage(text) {
  dailyMessage.textContent = text;
}

// Generate a simple unique ID
function createTaskId(prefix = "task") {
  return prefix + "-" + Date.now().toString() + "-" + Math.random().toString(36).slice(2, 6);
}

// Format YYYY-MM-DD and optional HH:MM into a readable label
function formatDueDate(dateStr, timeStr = "") {
  if (!dateStr && !timeStr) return "";

  const now = new Date();
  const todayStr = getTodayDateString(now);
  const tomorrowStr = getOffsetDateString(1);

  let datePart = "";
  if (dateStr === todayStr) {
    datePart = "Today";
  } else if (dateStr === tomorrowStr) {
    datePart = "Tomorrow";
  } else if (dateStr) {
    const parts = dateStr.split("-");
    if (parts.length === 3) {
      const parsed = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
      if (!Number.isNaN(parsed.getTime())) {
        datePart = parsed.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        });
      }
    }
    if (!datePart) datePart = dateStr;
  }

  let timePart = "";
  if (timeStr) {
    const timeParts = timeStr.split(":");
    if (timeParts.length === 2) {
      const hour24 = Number(timeParts[0]);
      const minute = timeParts[1];
      if (!Number.isNaN(hour24)) {
        const period = hour24 >= 12 ? "PM" : "AM";
        const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
        timePart = `${hour12}:${minute} ${period}`;
      }
    }
    if (!timePart) timePart = timeStr;
  }

  if (datePart && timePart) return `${datePart}, ${timePart}`;
  return datePart || timePart;
}

// Check if a pending task is Overdue or Due Soon
function getDueStatus(task) {
  if (task.completed || !task.dueDate) {
    return "";
  }

  const todayStr = getTodayDateString();
  const tomorrowStr = getOffsetDateString(1);
  const nowTime = getCurrentTimeString();

  if (task.dueDate < todayStr) {
    return "overdue";
  }
  if (task.dueDate === todayStr && task.dueTime && nowTime > task.dueTime) {
    return "overdue";
  }
  if (task.dueDate === todayStr || task.dueDate === tomorrowStr) {
    return "due-soon";
  }
  return "";
}

// Add a regular task
function addTask(text, category, priority, dueDate, dueTime) {
  const trimmedText = text.trim();

  if (!trimmedText) {
    setMessage("Please write a task before adding.");
    taskInput.focus();
    return;
  }

  const normalizedTime = dueTime || "";
  const normalizedDate = dueDate || (normalizedTime ? getTodayDateString() : "");

  const newTask = {
    id: createTaskId(),
    text: trimmedText,
    completed: false,
    category: normalizeCategory(category),
    priority: PRIORITIES.includes(priority) ? priority : "Medium",
    dueDate: normalizedDate,
    dueTime: normalizedTime,
    dailyTemplateId: "",
    dailyDate: "",
    createdDate: getTodayDateString(),
    completedDate: "",
  };

  tasks.unshift(newTask);
  editingTaskId = null;
  saveTasks();
  taskInput.value = "";
  dueDateInput.value = "";
  if (dueTimeInput) dueTimeInput.value = "";
  setMessage("");
  render();
}

// Toggle a task between completed and pending
function toggleTaskStatus(taskId) {
  const todayStr = getTodayDateString();
  tasks = tasks.map((task) => {
    if (task.id === taskId) {
      const nextCompleted = !task.completed;
      return {
        ...task,
        completed: nextCompleted,
        completedDate: nextCompleted ? todayStr : "",
      };
    }
    return task;
  });

  editingTaskId = null;
  saveTasks();
  updateTodayStreak();
  setMessage("");
  render();
}

// Delete a task
function deleteTask(taskId) {
  tasks = tasks.filter((task) => task.id !== taskId);
  editingTaskId = null;
  saveTasks();
  updateTodayStreak();
  setMessage("");
  render();
}

// Start editing a task
function startEditing(taskId) {
  editingTaskId = taskId;
  setMessage("");
  render();

  const editInput = document.querySelector(`[data-edit-id="${taskId}"]`);
  if (editInput) {
    editInput.focus();
    editInput.setSelectionRange(editInput.value.length, editInput.value.length);
  }
}

// Save edited task details
function saveEditedTask(
  taskId,
  updatedText,
  updatedCategory,
  updatedPriority,
  updatedDueDate,
  updatedDueTime
) {
  const trimmedText = updatedText.trim();

  if (!trimmedText) {
    setMessage("Task name cannot be empty. Please type a task or click Cancel.");
    const editInput = document.querySelector(`[data-edit-id="${taskId}"]`);
    if (editInput) {
      editInput.focus();
    }
    return;
  }

  const normalizedTime = updatedDueTime || "";
  const normalizedDate =
    updatedDueDate || (normalizedTime ? getTodayDateString() : "");

  tasks = tasks.map((task) => {
    if (task.id === taskId) {
      return {
        ...task,
        text: trimmedText,
        category: normalizeCategory(updatedCategory),
        priority: PRIORITIES.includes(updatedPriority) ? updatedPriority : task.priority,
        dueDate: normalizedDate,
        dueTime: normalizedTime,
      };
    }
    return task;
  });

  editingTaskId = null;
  saveTasks();
  setMessage("");
  render();
}

// Cancel task editing
function cancelEditing() {
  editingTaskId = null;
  setMessage("");
  render();
}

// Add a new Daily Work template and generate today's task right away
function addDailyTemplate(text, category, priority) {
  const trimmedText = text.trim();

  if (!trimmedText) {
    setDailyMessage("Please enter a daily task name (e.g. Homework or Exercise).");
    dailyInput.focus();
    return;
  }

  const newTemplate = {
    id: createTaskId("tpl"),
    text: trimmedText,
    category: normalizeCategory(category),
    priority: PRIORITIES.includes(priority) ? priority : "Medium",
    paused: false,
    lastGeneratedDate: "",
  };

  dailyTemplates.unshift(newTemplate);
  editingTemplateId = null;
  saveDailyTemplates();
  syncDailyTasksForDate();
  updateTodayStreak();

  dailyInput.value = "";
  setDailyMessage("");
  render();
}

// Toggle Pause / Resume for a Daily Work template
function togglePauseDailyTemplate(templateId) {
  dailyTemplates = dailyTemplates.map((tpl) => {
    if (tpl.id === templateId) {
      return { ...tpl, paused: !tpl.paused };
    }
    return tpl;
  });

  editingTemplateId = null;
  saveDailyTemplates();
  syncDailyTasksForDate();
  updateTodayStreak();
  setDailyMessage("");
  render();
}

// Delete a Daily Work template
function deleteDailyTemplate(templateId) {
  dailyTemplates = dailyTemplates.filter((tpl) => tpl.id !== templateId);
  editingTemplateId = null;
  saveDailyTemplates();
  setDailyMessage("");
  render();
}

// Start editing a Daily Work template
function startEditingDailyTemplate(templateId) {
  editingTemplateId = templateId;
  setDailyMessage("");
  renderDailyTemplates();

  const editInput = document.querySelector(`[data-daily-edit-id="${templateId}"]`);
  if (editInput) {
    editInput.focus();
    editInput.setSelectionRange(editInput.value.length, editInput.value.length);
  }
}

// Save edited Daily Work template (and update today's generated entry if present)
function saveEditedDailyTemplate(templateId, updatedText, updatedCategory, updatedPriority) {
  const trimmedText = updatedText.trim();

  if (!trimmedText) {
    setDailyMessage("Daily task name cannot be empty. Type a name or click Cancel.");
    const editInput = document.querySelector(`[data-daily-edit-id="${templateId}"]`);
    if (editInput) {
      editInput.focus();
    }
    return;
  }

  const nextCategory = normalizeCategory(updatedCategory);
  const nextPriority = PRIORITIES.includes(updatedPriority) ? updatedPriority : "Medium";

  dailyTemplates = dailyTemplates.map((tpl) => {
    if (tpl.id === templateId) {
      return {
        ...tpl,
        text: trimmedText,
        category: nextCategory,
        priority: nextPriority,
      };
    }
    return tpl;
  });

  const todayStr = getTodayDateString();
  let updatedTodayTask = false;
  tasks = tasks.map((task) => {
    if (task.dailyTemplateId === templateId && task.dailyDate === todayStr) {
      updatedTodayTask = true;
      return {
        ...task,
        text: trimmedText,
        category: nextCategory,
        priority: nextPriority,
      };
    }
    return task;
  });

  editingTemplateId = null;
  saveDailyTemplates();
  if (updatedTodayTask) saveTasks();
  setDailyMessage("");
  render();
}

// Cancel editing a Daily Work template
function cancelEditingDailyTemplate() {
  editingTemplateId = null;
  setDailyMessage("");
  renderDailyTemplates();
}

// Update Completed, Pending, Today's Progress, and Streak stats
function updateCounters() {
  const todayStr = getTodayDateString();
  const totalCount = tasks.length;
  const completedCount = tasks.filter((task) => task.completed).length;
  const pendingCount = totalCount - completedCount;

  // Today's tasks exclude past-day generated daily entries
  const todayTasks = tasks.filter(
    (task) => !(task.dailyDate && task.dailyDate !== todayStr)
  );
  const todayTotal = todayTasks.length;
  const todayCompleted = todayTasks.filter((task) => task.completed).length;
  const todayPending = todayTotal - todayCompleted;
  const percent =
    todayTotal === 0 ? 0 : Math.round((todayCompleted / todayTotal) * 100);

  pendingCountEl.textContent = pendingCount;
  completedCountEl.textContent = completedCount;
  progressPercentEl.textContent = `${percent}%`;
  progressFillEl.style.width = `${percent}%`;

  if (todayProgressNoteEl) {
    todayProgressNoteEl.textContent = `${todayCompleted} done \u2022 ${todayPending} pending`;
  }

  if (streakCountEl) {
    streakCountEl.textContent = dailyStreak.count;
  }
  if (streakUnitEl) {
    streakUnitEl.textContent = dailyStreak.count === 1 ? "day" : "days";
  }
  if (streakNoteEl) {
    const todayDaily = tasks.filter(
      (task) => task.dailyTemplateId && task.dailyDate === todayStr
    );
    if (dailyTemplates.length === 0) {
      streakNoteEl.textContent = "Add daily work below";
    } else if (
      todayDaily.length > 0 &&
      todayDaily.every((task) => task.completed)
    ) {
      streakNoteEl.textContent = "Today's daily work done!";
    } else {
      streakNoteEl.textContent = "Complete daily work today";
    }
  }

  if (dashboardSummaryEl) {
    const streakLabel = `${dailyStreak.count} ${dailyStreak.count === 1 ? "day" : "days"}`;
    dashboardSummaryEl.textContent = `Today: ${todayCompleted} completed \u2022 ${todayPending} pending (${percent}%) \u2022 Streak: ${streakLabel}`;
  }

  if (motivationTextEl) {
    if (todayTotal === 0) {
      motivationTextEl.textContent = "Add your first task above to start your day.";
    } else if (percent === 100) {
      motivationTextEl.textContent = "All tasks completed! Great job today!";
    } else {
      motivationTextEl.textContent = "You're making great progress. Keep it up!";
    }
  }
}

// Sync active state on both sidebar Menu and top filter pills, plus view visibility
function syncFilterButtons() {
  const isWeeklyView = currentView === "weekly";

  if (tasksViewEl) {
    tasksViewEl.hidden = isWeeklyView;
  }
  if (weeklySection) {
    weeklySection.hidden = !isWeeklyView;
  }
  if (navWeeklyBtn) {
    navWeeklyBtn.classList.toggle("active", isWeeklyView);
    navWeeklyBtn.setAttribute("aria-pressed", String(isWeeklyView));
  }

  filterButtons.forEach((btn) => {
    const matchesFilter = btn.dataset.filter === currentFilter;
    const isSidebarBtn = btn.classList.contains("nav-item");
    const isActive = isSidebarBtn ? !isWeeklyView && matchesFilter : matchesFilter;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  categoryFilterButtons.forEach((btn) => {
    const isActive = !isWeeklyView && btn.dataset.category === currentCategory;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  if (listHeadingEl) {
    const statusLabel =
      currentFilter === "pending"
        ? "Upcoming tasks"
        : currentFilter === "completed"
        ? "Completed tasks"
        : "Today's tasks";
    listHeadingEl.textContent =
      currentCategory === "all" ? statusLabel : `${currentCategory} — ${statusLabel}`;
  }
}

// Return tasks matching status filter, category filter, and search query
function getVisibleTasks() {
  const normalizedSearch = searchQuery.trim().toLowerCase();

  return tasks.filter((task) => {
    const matchesStatus =
      currentFilter === "all" ||
      (currentFilter === "pending" && !task.completed) ||
      (currentFilter === "completed" && task.completed);

    const matchesCategory =
      currentCategory === "all" || task.category === currentCategory;

    const matchesSearch =
      normalizedSearch === "" ||
      task.text.toLowerCase().includes(normalizedSearch);

    return matchesStatus && matchesCategory && matchesSearch;
  });
}

// Create a <select> dropdown for edit mode
function createSelect(options, selectedValue, ariaLabel) {
  const select = document.createElement("select");
  select.className = "text-input edit-input";
  select.setAttribute("aria-label", ariaLabel);

  options.forEach((optionValue) => {
    const option = document.createElement("option");
    option.value = optionValue;
    option.textContent = optionValue;
    if (optionValue === selectedValue) {
      option.selected = true;
    }
    select.appendChild(option);
  });

  return select;
}

// Build a single task <li> element
function createTaskElement(task) {
  const listItem = document.createElement("li");
  listItem.className = task.completed ? "task-item completed" : "task-item";

  // Edit mode view
  if (editingTaskId === task.id) {
    listItem.classList.add("editing");

    const editFields = document.createElement("div");
    editFields.className = "edit-fields";

    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.className = "text-input edit-input";
    editInput.value = task.text;
    editInput.setAttribute("data-edit-id", task.id);
    editInput.setAttribute("aria-label", `Edit task ${task.text}`);

    const editMetaFields = document.createElement("div");
    editMetaFields.className = "edit-meta-fields";

    const editCategorySelect = createSelect(
      CATEGORIES,
      task.category,
      "Edit task category"
    );
    const editPrioritySelect = createSelect(
      PRIORITIES,
      task.priority,
      "Edit task priority"
    );

    const editDueDateInput = document.createElement("input");
    editDueDateInput.type = "date";
    editDueDateInput.className = "text-input edit-input";
    editDueDateInput.value = task.dueDate || "";
    editDueDateInput.setAttribute("aria-label", "Edit due date");

    const editDueTimeInput = document.createElement("input");
    editDueTimeInput.type = "time";
    editDueTimeInput.className = "text-input edit-input";
    editDueTimeInput.value = task.dueTime || "";
    editDueTimeInput.setAttribute("aria-label", "Edit due time");

    const saveCurrentEdit = () =>
      saveEditedTask(
        task.id,
        editInput.value,
        editCategorySelect.value,
        editPrioritySelect.value,
        editDueDateInput.value,
        editDueTimeInput.value
      );

    editInput.addEventListener("input", () => {
      if (formMessage.textContent) {
        setMessage("");
      }
    });

    editFields.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        cancelEditing();
      }
    });

    editInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        saveCurrentEdit();
      }
    });

    editMetaFields.append(
      editCategorySelect,
      editPrioritySelect,
      editDueDateInput,
      editDueTimeInput
    );
    editFields.append(editInput, editMetaFields);

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.className = "btn btn-save";
    saveBtn.textContent = "Save";
    saveBtn.addEventListener("click", saveCurrentEdit);

    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "btn btn-cancel";
    cancelBtn.textContent = "Cancel";
    cancelBtn.addEventListener("click", cancelEditing);

    actions.append(saveBtn, cancelBtn);
    listItem.append(editFields, actions);
    return listItem;
  }

  // Normal view
  const taskMain = document.createElement("div");
  taskMain.className = "task-main";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "task-checkbox";
  checkbox.checked = task.completed;
  checkbox.setAttribute(
    "aria-label",
    task.completed
      ? `Mark "${task.text}" as pending`
      : `Mark "${task.text}" as completed`
  );
  checkbox.addEventListener("change", () => toggleTaskStatus(task.id));

  const taskContent = document.createElement("div");
  taskContent.className = "task-content";

  const taskText = document.createElement("span");
  taskText.className = "task-text";
  taskText.textContent = task.text;

  const taskBadges = document.createElement("div");
  taskBadges.className = "task-badges";

  const dueStatus = getDueStatus(task);
  if (dueStatus === "overdue") {
    listItem.classList.add("overdue");
  }

  const categoryBadge = document.createElement("span");
  categoryBadge.className = `badge badge-cat-${task.category.toLowerCase()}`;
  categoryBadge.textContent = task.category;

  const priorityBadge = document.createElement("span");
  priorityBadge.className = `badge badge-priority-${task.priority.toLowerCase()}`;
  priorityBadge.textContent = `${task.priority} Priority`;

  taskBadges.append(categoryBadge, priorityBadge);

  if (task.dailyTemplateId) {
    const dailyBadge = document.createElement("span");
    dailyBadge.className = "badge badge-daily";
    dailyBadge.textContent = "Daily";
    taskBadges.appendChild(dailyBadge);
  }

  if (dueStatus === "overdue") {
    const overdueBadge = document.createElement("span");
    overdueBadge.className = "badge badge-overdue";
    overdueBadge.textContent = "Overdue";
    taskBadges.appendChild(overdueBadge);
  } else if (dueStatus === "due-soon") {
    const dueSoonBadge = document.createElement("span");
    dueSoonBadge.className = "badge badge-due-soon";
    dueSoonBadge.textContent = "Due Soon";
    taskBadges.appendChild(dueSoonBadge);
  }

  taskContent.append(taskText, taskBadges);
  taskMain.append(checkbox, taskContent);

  const taskRight = document.createElement("div");
  taskRight.className = "task-right";

  if (task.dueDate || task.dueTime) {
    const dueLabel = document.createElement("span");
    dueLabel.className = dueStatus ? `due-label ${dueStatus}` : "due-label";
    dueLabel.textContent = formatDueDate(task.dueDate, task.dueTime);
    taskRight.appendChild(dueLabel);
  }

  const actions = document.createElement("div");
  actions.className = "task-actions";

  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.className = "btn btn-action";
  editBtn.textContent = "Edit";
  editBtn.setAttribute("aria-label", `Edit "${task.text}"`);
  editBtn.addEventListener("click", () => startEditing(task.id));

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "btn btn-action btn-delete";
  deleteBtn.textContent = "Delete";
  deleteBtn.setAttribute("aria-label", `Delete "${task.text}"`);
  deleteBtn.addEventListener("click", () => deleteTask(task.id));

  actions.append(editBtn, deleteBtn);
  taskRight.appendChild(actions);
  listItem.append(taskMain, taskRight);
  return listItem;
}

// Build a single Daily Work template <li> element
function createDailyTemplateElement(template) {
  const item = document.createElement("li");
  item.className = template.paused
    ? "daily-template-item paused"
    : "daily-template-item";

  if (editingTemplateId === template.id) {
    item.classList.add("editing");

    const editGrid = document.createElement("div");
    editGrid.className = "daily-edit-grid";

    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.className = "text-input edit-input";
    editInput.value = template.text;
    editInput.setAttribute("data-daily-edit-id", template.id);
    editInput.setAttribute("aria-label", `Edit daily task ${template.text}`);

    const editCategorySelect = createSelect(
      CATEGORIES,
      template.category,
      "Edit daily task category"
    );
    const editPrioritySelect = createSelect(
      PRIORITIES,
      template.priority,
      "Edit daily task priority"
    );

    const saveCurrentDailyEdit = () =>
      saveEditedDailyTemplate(
        template.id,
        editInput.value,
        editCategorySelect.value,
        editPrioritySelect.value
      );

    editInput.addEventListener("input", () => {
      if (dailyMessage.textContent) {
        setDailyMessage("");
      }
    });

    editGrid.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        cancelEditingDailyTemplate();
      }
    });

    editInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        saveCurrentDailyEdit();
      }
    });

    editGrid.append(editInput, editCategorySelect, editPrioritySelect);

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.className = "btn btn-save";
    saveBtn.textContent = "Save";
    saveBtn.addEventListener("click", saveCurrentDailyEdit);

    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "btn btn-cancel";
    cancelBtn.textContent = "Cancel";
    cancelBtn.addEventListener("click", cancelEditingDailyTemplate);

    actions.append(saveBtn, cancelBtn);
    item.append(editGrid, actions);
    return item;
  }

  const info = document.createElement("div");
  info.className = "daily-template-info";

  const title = document.createElement("span");
  title.className = "daily-template-title";
  title.textContent = template.text;

  const badges = document.createElement("div");
  badges.className = "task-badges";

  const catBadge = document.createElement("span");
  catBadge.className = `badge badge-cat-${template.category.toLowerCase()}`;
  catBadge.textContent = template.category;

  const prioBadge = document.createElement("span");
  prioBadge.className = `badge badge-priority-${template.priority.toLowerCase()}`;
  prioBadge.textContent = template.priority;

  badges.append(catBadge, prioBadge);

  if (template.paused) {
    const pausedBadge = document.createElement("span");
    pausedBadge.className = "badge badge-paused";
    pausedBadge.textContent = "Paused";
    badges.appendChild(pausedBadge);
  }

  info.append(title, badges);

  const actions = document.createElement("div");
  actions.className = "task-actions";

  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.className = "btn btn-action";
  editBtn.textContent = "Edit";
  editBtn.setAttribute("aria-label", `Edit daily task "${template.text}"`);
  editBtn.addEventListener("click", () => startEditingDailyTemplate(template.id));

  const pauseBtn = document.createElement("button");
  pauseBtn.type = "button";
  pauseBtn.className = "btn btn-action";
  pauseBtn.textContent = template.paused ? "Resume" : "Pause";
  pauseBtn.setAttribute(
    "aria-label",
    template.paused
      ? `Resume daily task "${template.text}"`
      : `Pause daily task "${template.text}"`
  );
  pauseBtn.addEventListener("click", () => togglePauseDailyTemplate(template.id));

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "btn btn-action btn-delete";
  deleteBtn.textContent = "Delete";
  deleteBtn.setAttribute("aria-label", `Delete daily task "${template.text}"`);
  deleteBtn.addEventListener("click", () => deleteDailyTemplate(template.id));

  actions.append(editBtn, pauseBtn, deleteBtn);
  item.append(info, actions);
  return item;
}

// Render the Daily Work template list
function renderDailyTemplates() {
  dailyTemplateList.innerHTML = "";

  if (dailyTemplates.length === 0) {
    dailyEmptyState.hidden = false;
    return;
  }

  dailyEmptyState.hidden = true;
  dailyTemplates.forEach((template) => {
    dailyTemplateList.appendChild(createDailyTemplateElement(template));
  });
}

// Get Monday-Sunday week dates and readable label for a given week offset
function getWeekInfo(weekOffset = 0) {
  const now = new Date();
  const dayOfWeek = now.getDay(); // 0 = Sun, 1 = Mon, ... 6 = Sat
  const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  const monday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + diffToMonday + weekOffset * 7
  );

  const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const days = [];
  for (let i = 0; i < 7; i += 1) {
    const d = new Date(
      monday.getFullYear(),
      monday.getMonth(),
      monday.getDate() + i
    );
    days.push({
      dateStr: getTodayDateString(d),
      label: dayNames[i],
    });
  }

  const sunday = new Date(
    monday.getFullYear(),
    monday.getMonth(),
    monday.getDate() + 6
  );

  const startFormatted = monday.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
  const endFormatted = sunday.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return {
    days,
    startDateStr: days[0].dateStr,
    endDateStr: days[6].dateStr,
    rangeLabel: `${startFormatted} - ${endFormatted}`,
  };
}

// Compute weekly stats from saved tasks
function calculateWeeklyStats(weekOffset = 0) {
  const week = getWeekInfo(weekOffset);
  const { startDateStr, endDateStr, days } = week;

  const completedTasks = [];
  const pendingTasks = [];

  tasks.forEach((task) => {
    if (task.completed) {
      const doneDate =
        task.completedDate || task.dailyDate || task.dueDate || task.createdDate;
      if (doneDate >= startDateStr && doneDate <= endDateStr) {
        completedTasks.push({ task, doneDate });
      }
    } else {
      const targetDate = task.dueDate || task.dailyDate || task.createdDate;
      if (targetDate >= startDateStr && targetDate <= endDateStr) {
        pendingTasks.push(task);
      }
    }
  });

  const completed = completedTasks.length;
  const pending = pendingTasks.length;
  const total = completed + pending;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  const dayCounts = days.map((day) => ({
    ...day,
    count: completedTasks.filter((entry) => entry.doneDate === day.dateStr).length,
  }));

  const dailyCompleted = completedTasks.filter(
    (entry) => Boolean(entry.task.dailyTemplateId)
  ).length;
  const dailyPending = pendingTasks.filter(
    (task) => Boolean(task.dailyTemplateId)
  ).length;
  const dailyTotal = dailyCompleted + dailyPending;
  const dailyPercent =
    dailyTotal === 0 ? 0 : Math.round((dailyCompleted / dailyTotal) * 100);

  const categories = CATEGORIES.map((category) => {
    const catCompleted = completedTasks.filter(
      (entry) => entry.task.category === category
    ).length;
    const catPending = pendingTasks.filter(
      (task) => task.category === category
    ).length;
    const catTotal = catCompleted + catPending;
    const catPercent =
      catTotal === 0 ? 0 : Math.round((catCompleted / catTotal) * 100);

    return {
      category,
      completed: catCompleted,
      pending: catPending,
      total: catTotal,
      percent: catPercent,
    };
  });

  return {
    ...week,
    completed,
    pending,
    total,
    percent,
    dayCounts,
    dailyWork: {
      completed: dailyCompleted,
      pending: dailyPending,
      total: dailyTotal,
      percent: dailyPercent,
    },
    categories,
  };
}

// Build a single stat box for Daily Work weekly summary
function createDailyStatBox(value, label) {
  const box = document.createElement("div");
  box.className = "daily-stat-box";

  const num = document.createElement("strong");
  num.className = "daily-stat-num";
  num.textContent = value;

  const lbl = document.createElement("span");
  lbl.className = "daily-stat-lbl";
  lbl.textContent = label;

  box.append(num, lbl);
  return box;
}

// Render the Weekly Performance dashboard
function renderWeeklyPerformance() {
  if (!weeklySection || !weeklyBarChartEl) {
    return;
  }

  const currentStats = calculateWeeklyStats(selectedWeekOffset);
  const prevStats = calculateWeeklyStats(selectedWeekOffset - 1);
  const todayStr = getTodayDateString();

  if (weeklyRangeLabelEl) {
    const prefix =
      selectedWeekOffset === 0
        ? "This Week: "
        : selectedWeekOffset === -1
        ? "Last Week: "
        : selectedWeekOffset === 1
        ? "Next Week: "
        : "";
    weeklyRangeLabelEl.textContent = `${prefix}${currentStats.rangeLabel}`;
  }

  if (thisWeekBtn) {
    thisWeekBtn.classList.toggle("active", selectedWeekOffset === 0);
  }

  weeklyCompletedCountEl.textContent = currentStats.completed;
  weeklyPendingCountEl.textContent = currentStats.pending;
  weeklyPercentEl.textContent = `${currentStats.percent}%`;
  weeklyProgressFillEl.style.width = `${currentStats.percent}%`;

  // Previous week comparison (hide if previous week has no data)
  if (weeklyComparisonEl) {
    if (prevStats.total === 0) {
      weeklyComparisonEl.hidden = true;
      weeklyComparisonEl.textContent = "";
      weeklyComparisonEl.className = "weekly-comparison";
    } else {
      weeklyComparisonEl.hidden = false;
      const diff = currentStats.percent - prevStats.percent;
      if (diff > 0) {
        weeklyComparisonEl.className = "weekly-comparison up";
        weeklyComparisonEl.textContent = `+${diff}% vs previous week (${prevStats.percent}%)`;
      } else if (diff < 0) {
        weeklyComparisonEl.className = "weekly-comparison down";
        weeklyComparisonEl.textContent = `${diff}% vs previous week (${prevStats.percent}%)`;
      } else {
        weeklyComparisonEl.className = "weekly-comparison same";
        weeklyComparisonEl.textContent = `Same as previous week (${prevStats.percent}%)`;
      }
    }
  }

  // 7-day bar chart
  weeklyBarChartEl.innerHTML = "";
  const maxDayCount = Math.max(1, ...currentStats.dayCounts.map((d) => d.count));

  currentStats.dayCounts.forEach((day) => {
    const col = document.createElement("div");
    col.className = day.dateStr === todayStr ? "bar-col today" : "bar-col";

    const countEl = document.createElement("span");
    countEl.className = "bar-count";
    countEl.textContent = day.count;

    const track = document.createElement("div");
    track.className = "bar-track";

    const fill = document.createElement("div");
    fill.className = day.count === 0 ? "bar-fill zero" : "bar-fill";
    const heightPercent =
      day.count === 0 ? 5 : Math.max(12, Math.round((day.count / maxDayCount) * 100));
    fill.style.height = `${heightPercent}%`;
    track.appendChild(fill);

    const dayEl = document.createElement("span");
    dayEl.className = "bar-day";
    dayEl.textContent = day.label;

    col.append(countEl, track, dayEl);
    weeklyBarChartEl.appendChild(col);
  });

  // Daily Work weekly summary
  if (weeklyDailySummaryEl) {
    weeklyDailySummaryEl.innerHTML = "";
    weeklyDailySummaryEl.append(
      createDailyStatBox(currentStats.dailyWork.completed, "Completed"),
      createDailyStatBox(currentStats.dailyWork.pending, "Pending"),
      createDailyStatBox(`${currentStats.dailyWork.percent}%`, "Done Rate")
    );
  }

  // Category-wise summary
  if (weeklyCategoryListEl) {
    weeklyCategoryListEl.innerHTML = "";
    currentStats.categories.forEach((cat) => {
      const row = document.createElement("li");
      row.className = "weekly-cat-row";

      const top = document.createElement("div");
      top.className = "weekly-cat-top";

      const name = document.createElement("span");
      name.className = "weekly-cat-name";

      const dot = document.createElement("span");
      dot.className = `list-dot dot-${cat.category.toLowerCase()}`;
      dot.setAttribute("aria-hidden", "true");

      const nameText = document.createElement("span");
      nameText.textContent = cat.category;
      name.append(dot, nameText);

      const count = document.createElement("span");
      count.className = "weekly-cat-count";
      count.textContent = `${cat.completed}/${cat.total} done`;

      top.append(name, count);

      const track = document.createElement("div");
      track.className = "weekly-cat-track";

      const fill = document.createElement("div");
      fill.className = "weekly-cat-fill";
      fill.style.width = `${cat.percent}%`;
      track.appendChild(fill);

      row.append(top, track);
      weeklyCategoryListEl.appendChild(row);
    });
  }
}

// Render the full UI based on current state
function render() {
  updateCounters();
  syncFilterButtons();

  const visibleTasks = getVisibleTasks();
  taskList.innerHTML = "";

  if (visibleTasks.length === 0) {
    emptyState.hidden = false;
    if (tasks.length === 0) {
      emptyState.textContent = "No tasks yet. Add your first task above!";
    } else if (searchQuery.trim() !== "") {
      emptyState.textContent = "No tasks match your search.";
    } else if (currentCategory !== "all") {
      emptyState.textContent = `No ${currentFilter === "all" ? "" : currentFilter + " "}tasks in ${currentCategory}.`;
    } else if (currentFilter === "pending") {
      emptyState.textContent = "No upcoming pending tasks.";
    } else if (currentFilter === "completed") {
      emptyState.textContent = "No completed tasks yet.";
    } else {
      emptyState.textContent = "No tasks found.";
    }
  } else {
    emptyState.hidden = true;
    visibleTasks.forEach((task) => {
      taskList.appendChild(createTaskElement(task));
    });
  }

  renderDailyTemplates();
  renderWeeklyPerformance();
}

// Event Listeners
brandResetBtn.addEventListener("click", () => {
  currentView = "tasks";
  currentFilter = "all";
  currentCategory = "all";
  searchQuery = "";
  searchInput.value = "";
  editingTaskId = null;
  setMessage("");
  render();
});

if (navDailyBtn) {
  navDailyBtn.addEventListener("click", () => {
    currentView = "tasks";
    render();
    if (dailyWorkSection && typeof dailyWorkSection.scrollIntoView === "function") {
      dailyWorkSection.scrollIntoView({ behavior: "smooth" });
    }
    dailyInput.focus();
  });
}

if (navWeeklyBtn) {
  navWeeklyBtn.addEventListener("click", () => {
    currentView = "weekly";
    editingTaskId = null;
    editingTemplateId = null;
    setMessage("");
    render();
  });
}

if (prevWeekBtn) {
  prevWeekBtn.addEventListener("click", () => {
    selectedWeekOffset -= 1;
    renderWeeklyPerformance();
  });
}

if (thisWeekBtn) {
  thisWeekBtn.addEventListener("click", () => {
    selectedWeekOffset = 0;
    renderWeeklyPerformance();
  });
}

if (nextWeekBtn) {
  nextWeekBtn.addEventListener("click", () => {
    selectedWeekOffset += 1;
    renderWeeklyPerformance();
  });
}

quickAddBtn.addEventListener("click", () => {
  if (taskInput.value.trim()) {
    addTask(
      taskInput.value,
      categoryInput.value,
      priorityInput.value,
      dueDateInput.value,
      dueTimeInput ? dueTimeInput.value : ""
    );
  } else {
    taskInput.focus();
  }
});

searchToggleBtn.addEventListener("click", () => {
  currentView = "tasks";
  render();
  searchInput.focus();
});

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addTask(
    taskInput.value,
    categoryInput.value,
    priorityInput.value,
    dueDateInput.value,
    dueTimeInput ? dueTimeInput.value : ""
  );
});

taskInput.addEventListener("input", () => {
  if (formMessage.textContent) {
    setMessage("");
  }
});

dailyForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addDailyTemplate(
    dailyInput.value,
    dailyCategoryInput.value,
    dailyPriorityInput.value
  );
});

dailyInput.addEventListener("input", () => {
  if (dailyMessage.textContent) {
    setDailyMessage("");
  }
});

searchInput.addEventListener("input", (event) => {
  searchQuery = event.target.value;
  editingTaskId = null;
  render();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentView = "tasks";
    currentFilter = button.dataset.filter;
    editingTaskId = null;
    setMessage("");
    render();
  });
});

categoryFilterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentView = "tasks";
    const clickedCategory = button.dataset.category;
    currentCategory =
      currentCategory === clickedCategory ? "all" : clickedCategory;
    if (currentCategory !== "all") {
      categoryInput.value = currentCategory;
    }
    editingTaskId = null;
    setMessage("");
    render();
  });
});

themeToggleBtn.addEventListener("click", () => {
  const isCurrentlyDark = document.body.classList.contains("dark-theme");
  const nextTheme = isCurrentlyDark ? "light" : "dark";
  applyTheme(nextTheme);
  saveTheme(nextTheme);
});

if (authThemeToggleBtn) {
  authThemeToggleBtn.addEventListener("click", () => {
    const isCurrentlyDark = document.body.classList.contains("dark-theme");
    const nextTheme = isCurrentlyDark ? "light" : "dark";
    applyTheme(nextTheme);
    saveTheme(nextTheme);
  });
}

if (toggleLoginPasswordBtn && loginPasswordInput) {
  toggleLoginPasswordBtn.addEventListener("click", () => {
    togglePasswordVisibility(loginPasswordInput, toggleLoginPasswordBtn);
  });
}

if (toggleSignupPasswordBtn && signupPasswordInput) {
  toggleSignupPasswordBtn.addEventListener("click", () => {
    togglePasswordVisibility(signupPasswordInput, toggleSignupPasswordBtn);
  });
}

if (showSignupBtn) {
  showSignupBtn.addEventListener("click", () => {
    setAuthMode("signup");
    if (signupNameInput) signupNameInput.focus();
  });
}

if (showLoginBtn) {
  showLoginBtn.addEventListener("click", () => {
    setAuthMode("login");
    if (loginEmailInput) loginEmailInput.focus();
  });
}

if (forgotPasswordBtn) {
  forgotPasswordBtn.addEventListener("click", () => {
    setAuthMode("forgot");
    if (resetEmailInput) {
      resetEmailInput.value = loginEmailInput ? loginEmailInput.value.trim() : "";
      resetEmailInput.focus();
    }
  });
}

if (forgotBackBtn) {
  forgotBackBtn.addEventListener("click", () => {
    setAuthMode("login");
    if (loginEmailInput) loginEmailInput.focus();
  });
}

if (demoLoginBtn) {
  demoLoginBtn.addEventListener("click", () => {
    if (loginEmailInput) loginEmailInput.value = DEFAULT_DEMO_ACCOUNT.email;
    if (loginPasswordInput) loginPasswordInput.value = DEFAULT_DEMO_ACCOUNT.password;
    saveSession(DEFAULT_DEMO_ACCOUNT, Boolean(rememberMeInput && rememberMeInput.checked));
    enterApp(DEFAULT_DEMO_ACCOUNT);
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = loginEmailInput ? loginEmailInput.value.trim().toLowerCase() : "";
    const password = loginPasswordInput ? loginPasswordInput.value : "";

    if (!email || !password) {
      setAuthMessage(loginMessage, "Please enter both email address and password.");
      return;
    }

    const accounts = loadAccounts();
    const matched = accounts.find(
      (acc) => acc.email.toLowerCase() === email && acc.password === password
    );

    if (!matched) {
      setAuthMessage(
        loginMessage,
        "Invalid email or password. Try demo or Create an Account."
      );
      return;
    }

    setAuthMessage(loginMessage, "");
    saveSession(matched, Boolean(rememberMeInput && rememberMeInput.checked));
    enterApp(matched);
  });
}

if (signupForm) {
  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = signupNameInput ? signupNameInput.value.trim() : "";
    const email = signupEmailInput ? signupEmailInput.value.trim().toLowerCase() : "";
    const password = signupPasswordInput ? signupPasswordInput.value : "";

    if (!name || !email || !password) {
      setAuthMessage(signupMessage, "Please fill in your name, email, and password.");
      return;
    }
    if (password.length < 4) {
      setAuthMessage(signupMessage, "Password must be at least 4 characters long.");
      return;
    }

    const accounts = loadAccounts();
    const exists = accounts.some((acc) => acc.email.toLowerCase() === email);
    if (exists) {
      setAuthMessage(signupMessage, "An account with this email already exists.");
      return;
    }

    const newAccount = { name, email, password };
    accounts.push(newAccount);
    saveAccounts(accounts);
    setAuthMessage(signupMessage, "");
    saveSession(newAccount, true);
    enterApp(newAccount);
  });
}

if (forgotForm) {
  forgotForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = resetEmailInput ? resetEmailInput.value.trim().toLowerCase() : "";
    const nextPassword = resetPasswordInput ? resetPasswordInput.value : "";

    if (!email || !nextPassword) {
      setAuthMessage(forgotMessage, "Please enter your email and a new password.");
      return;
    }
    if (nextPassword.length < 4) {
      setAuthMessage(forgotMessage, "New password must be at least 4 characters.");
      return;
    }

    const accounts = loadAccounts();
    const idx = accounts.findIndex((acc) => acc.email.toLowerCase() === email);
    if (idx === -1) {
      setAuthMessage(forgotMessage, "No account found with that email.");
      return;
    }

    accounts[idx].password = nextPassword;
    saveAccounts(accounts);
    if (resetPasswordInput) resetPasswordInput.value = "";
    setAuthMode("login");
    if (loginEmailInput) loginEmailInput.value = email;
    setAuthMessage(loginMessage, "Password updated! Please sign in.", true);
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    clearSession();
    if (loginPasswordInput) loginPasswordInput.value = "";
    showAuthScreen("login");
  });
}

if (userProfileBtn && userNameForm && userNameInput) {
  userProfileBtn.addEventListener("click", () => {
    userProfileBtn.hidden = true;
    userNameForm.hidden = false;
    userNameInput.value = userName;
    userNameInput.focus();
    userNameInput.setSelectionRange(
      userNameInput.value.length,
      userNameInput.value.length
    );
  });

  userNameForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const nextName = userNameInput.value.trim();
    if (!nextName) {
      userNameInput.focus();
      return;
    }
    userName = nextName;
    saveUserName(userName);
    updateUserGreeting();
    userNameForm.hidden = true;
    userProfileBtn.hidden = false;
  });

  userNameForm.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      userNameForm.hidden = true;
      userProfileBtn.hidden = false;
    }
  });
}

if (userNameCancelBtn && userNameForm && userProfileBtn) {
  userNameCancelBtn.addEventListener("click", () => {
    userNameForm.hidden = true;
    userProfileBtn.hidden = false;
  });
}

// Initialize theme and check active session (Page 1 Auth vs Page 2 To-Do App)
applyTheme(loadTheme());
const initialSession = loadActiveSession();
if (initialSession || !authScreenEl) {
  enterApp(initialSession);
} else {
  showAuthScreen("login");
}
