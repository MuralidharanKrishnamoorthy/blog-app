import { NextResponse } from "next/server";
import type { ERRORS } from "../constants/errors";

type ApiError = (typeof ERRORS)[keyof typeof ERRORS];

export const errorResponse = ({ message, status }: ApiError) =>
  NextResponse.json({ error: message }, { status });
