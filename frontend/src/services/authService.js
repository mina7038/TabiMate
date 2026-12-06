import {
  sendEmail,
  verifyEmail,
  login,
} from "../api/auth";


export const sendVerificationCode = async (email) => {
  const response = await sendEmail(email);
  return response.data;
};

export const verifyVerificationCode = async (email, code) => {
  const response = await verifyEmail(email, code);
  return response.data;
};

export const loginUser = async (email) => {
  const response = await login(email);
  return response.data;
};
