import { handleAPIError, post } from "src/api/requests";

import type { APIResult } from "src/api/requests";

export type User = {
  _id: string;
  name: string;
  profilePictureURL?: string;
};

export type createUserRequest = {
  name: string;
  profilePictureURL?: string;
};

export async function createUser(user: createUserRequest): Promise<APIResult<User>> {
  try {
    const res = await post("/api/user", user);
    return { success: true, data: (await res.json()) as User };
  } catch (error) {
    return handleAPIError(error);
  }
}
