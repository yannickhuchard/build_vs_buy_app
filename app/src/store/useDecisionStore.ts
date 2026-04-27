import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { defaultInputs, computeDecision } from '../model/DecisionEngine';
import type { InputVariables, DecisionResult } from '../model/DecisionEngine';

export interface SavedDecision {
  id: string;
  projectName: string;
  date: string;
  inputs: InputVariables;
  result: DecisionResult;
}

interface DecisionState {
  inputs: InputVariables;
  result: DecisionResult;
  savedDecisions: SavedDecision[];
  updateInput: <K extends keyof InputVariables>(key: K, value: InputVariables[K]) => void;
  saveDecision: (projectName: string) => void;
  deleteDecision: (id: string) => void;
  reset: () => void;
}

export const useDecisionStore = create<DecisionState>()(
  persist(
    (set, get) => ({
      inputs: defaultInputs,
      result: computeDecision(defaultInputs),
      savedDecisions: [],
      updateInput: (key, value) => set((state) => {
        const newInputs = { ...state.inputs, [key]: value };
        return {
          inputs: newInputs,
          result: computeDecision(newInputs)
        };
      }),
      saveDecision: (projectName) => set((state) => ({
        savedDecisions: [
          {
            id: crypto.randomUUID(),
            projectName,
            date: new Date().toISOString(),
            inputs: state.inputs,
            result: state.result
          },
          ...state.savedDecisions
        ]
      })),
      deleteDecision: (id) => set((state) => ({
        savedDecisions: state.savedDecisions.filter(d => d.id !== id)
      })),
      reset: () => set({ inputs: defaultInputs, result: computeDecision(defaultInputs) })
    }),
    {
      name: 'build-vs-buy-storage'
    }
  )
);
