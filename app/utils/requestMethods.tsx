"use client";
import axios, { AxiosInstance } from "axios";

const BASE_URL: string | undefined = process.env.NEXT_PUBLIC_BASE_URL;

export const publicRequest: AxiosInstance = axios.create({
  baseURL: BASE_URL,
});
