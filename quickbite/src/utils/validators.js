export const isEmpty = (value) => {
  return !value || value.trim() === "";
};

export const isValidEmail = (email) => {
  return /\S+@\S+\.\S+/.test(email);
};

export const isValidPhone = (phone) => {
  return /^[0-9]{10}$/.test(phone);
};
