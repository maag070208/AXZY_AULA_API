import { TResult } from "@src/core/dto/TResult";

export const createTResult = <T>(
  data: T,
  message: string = "Success",
  success: boolean = true
): TResult<T> => {

    if (message !== "Success") {
        success = false;
    }

  return {
    data,
    message,
    success
  };
};