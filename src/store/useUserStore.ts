import { create } from "zustand";
import { persist } from "zustand/middleware";

type UserStore = {
  sessionToken: string;
  userEmail: string;

  cachedBookings: any[];

  setSessionToken:
    (token: string) => void;

  setUserEmail:
    (email: string) => void;

  setCachedBookings:
    (bookings: any[]) => void;

  resetUserStore:
    () => void;
};

export const useUserStore =
  create<UserStore>()(
    persist(
      (set) => ({

        sessionToken: "",

        userEmail: "",

        cachedBookings: [],

        setSessionToken:
          (token) =>
            set({
              sessionToken:
                token,
            }),

        setUserEmail:
          (email) =>
            set({
              userEmail:
                email,
            }),

        setCachedBookings:
          (bookings) =>
            set({
              cachedBookings:
                bookings,
            }),

        resetUserStore:
          () =>
            set({
              sessionToken: "",
              userEmail: "",
              cachedBookings: [],
            }),
      }),

      {
        name: "user-store",

        partialize:
          (state) => ({

            sessionToken:
              state.sessionToken,

            userEmail:
              state.userEmail,
          }),
      }
    )
  );