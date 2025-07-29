import { TRPCResponseMessage } from "@trpc/server/unstable-core-do-not-import";
import {
  object,
  string,
  discriminatedUnion,
  literal,
  unknown,
  type infer as ZodInfer,
  number,
} from "zod/v4";

const query = object({
  id: string(),
  path: string(),
  type: literal("query"),
  input: unknown(),
});

const mutation = object({
  id: string(),
  path: string(),
  type: literal("mutation"),
  input: unknown(),
});

const subscription = object({
  id: string(),
  path: string(),
  type: literal("subscription"),
  input: unknown(),
});

const stopSubscription = object({
  id: string(),
  path: string(),
  type: literal("subscription.stop"),
});

export const request = discriminatedUnion("type", [
  query,
  mutation,
  subscription,
  stopSubscription,
]);

export type Request = ZodInfer<typeof request>;

const dataResponse = object({
  id: string(),
  type: literal("data"),
  data: unknown(),
});

const startedResponse = object({
  id: string(),
  type: literal("started"),
});

const stoppedResponse = object({
  id: string(),
  type: literal("stopped"),
});

const errorResponse = object({
  id: string(),
  type: literal("error"),
  code: number(),
  data: unknown(),
  message: string(),
});

export const response = discriminatedUnion("type", [
  dataResponse,
  startedResponse,
  stoppedResponse,
  errorResponse,
]);

export type Response = ZodInfer<typeof response>;
