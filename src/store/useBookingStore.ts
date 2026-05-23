import { create } from "zustand";
import { persist } from "zustand/middleware";

type BookingStore = {
  selectedFlightId: number | null;
  selectedSeat: string;

  setSelectedFlightId: (id: number) => void;
  setSelectedSeat: (seat: string) => void;

  resetBookingStore: () => void;
};

export const useBookingStore = create<BookingStore>()(
  persist(
    (set) => ({
      selectedFlightId: null,
      selectedSeat: "",

      setSelectedFlightId: (id) =>
        set({ selectedFlightId: id }),

      setSelectedSeat: (seat) =>
        set({ selectedSeat: seat }),

      resetBookingStore: () =>
        set({
          selectedFlightId: null,
          selectedSeat: "",
        }),
    }),
    {
  name: "booking-store",

  partialize: (state) => ({
    selectedFlightId:
      state.selectedFlightId,

    selectedSeat:
      state.selectedSeat,
  }),
}
  )
);