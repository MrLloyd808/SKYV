import { create } from "zustand";
import { persist } from "zustand/middleware";


export const useTheme = create( persist((set) => ({
 mode: "luxury",
 ThemeLuxury: () => set(() => ({
    mode: "luxury"
 })),
 ThemeNord: () => set(() => ({
    mode: "nord"
 }))
})), {
    name: "theme-mode"
})

export const useSideBar = create((set) => ({
    isHidden: true,
    Hide: () => set(() => ({
        isHidden: true
    })),
    Show: () => set(() => ({
        isHidden: false 
    }))
}))