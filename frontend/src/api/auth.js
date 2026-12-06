import api from "./api";

export const sendEmail = (email) =>
    api.post("/auth/email/send", { email });

export const verifyEmail = (email, code) =>
    api.post("/auth/email/verify", {
        email,
        code,
    });

export const login = (email) =>
    api.post("/auth/login", { email });