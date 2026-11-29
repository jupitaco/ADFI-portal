"use client";
import axios, { AxiosInstance } from "axios";

const BASE_URL: string | undefined =
  typeof window !== "undefined"
    ? "/drupal-api/"
    : process.env.NEXT_PUBLIC_BASE_URL;
const CUSTOM_BASE_URL: string | undefined =
  process.env.NEXT_PUBLIC_CUSTOM_BASE_URL;

export const publicRequest: AxiosInstance = axios.create({
  baseURL: BASE_URL,
});
export const customPublicRequest: AxiosInstance = axios.create({
  baseURL: CUSTOM_BASE_URL,
});
