/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";
import type * as activities from "../activities.js";
import type * as clerk from "../clerk.js";
import type * as decks from "../decks.js";
import type * as discord from "../discord.js";
import type * as feedback from "../feedback.js";
import type * as flashcards from "../flashcards.js";
import type * as http from "../http.js";
import type * as notes from "../notes.js";
import type * as polls from "../polls.js";
import type * as stripe from "../stripe.js";
import type * as studylist from "../studylist.js";
import type * as submissions from "../submissions.js";
import type * as users from "../users.js";
import type * as util from "../util.js";

/**
 * A utility for referencing Convex functions in your app's API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
declare const fullApi: ApiFromModules<{
  activities: typeof activities;
  clerk: typeof clerk;
  decks: typeof decks;
  discord: typeof discord;
  feedback: typeof feedback;
  flashcards: typeof flashcards;
  http: typeof http;
  notes: typeof notes;
  polls: typeof polls;
  stripe: typeof stripe;
  studylist: typeof studylist;
  submissions: typeof submissions;
  users: typeof users;
  util: typeof util;
}>;
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;
