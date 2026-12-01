import { create } from "zustand";


export const useCounterStore = create((set)=>({
    count:0,
    increase : ()=> set((state) =>({count:state.count + 1})),
    reset :()=>set({count:0})
}))


// Aba ke gardai chau: Hamile ekta global state store (useCounterStore) banairaxau.
// Kasari kaam garxa:

// create function le Zustand ko store setup garxa.

// count: 0 le initial state (value) set garxa.

// increase action le existing count lai 1 le badhauna set function use garxa.
// reset: () => set({ count: 0 }): State update garda purano state access garnu naparda direct object pass garna milcha.


// ***create lea  k garxaw ***
// K garxa: Zustand ma global store banaune main function ho.
// Arguments: Euta callback function linxa jasle (set, get) dinxa—teti ho!