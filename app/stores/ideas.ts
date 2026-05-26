import { defineStore } from "pinia";
import type { Idea } from "~/types/idea";

export const useIdeaStore = defineStore(
  "ideas",
  () => {
    // 1. State: list of ideas: strictly typed as an array of Idea-Objekten
    const ideas = ref<Idea[]>([]);

    // 2. Getter: Calculates the "Energylevel" of an Idea based on time since last fed
    const getIdeaEnergy = (idea: Idea): number => {
      const millisecondsPerDay = 24 * 60 * 60 * 1000;
      const daysPassed = (Date.now() - idea.lastFedAt) / millisecondsPerDay;

      // Calcculate the remaining energy. Starts at 100% and loses 10% per Day, never below 0%
      return Math.max(0, Math.round(100 - daysPassed * 10));
    };

    // 3. Action: Add new Idea via Braindumping-Textinput
    const addIdea = (title: string) => {
      if (!title.trim()) return; // no empty inputs allowed

      const newIdea: Idea = {
        id: crypto.randomUUID(),
        title,
        createdAt: Date.now(),
        lastFedAt: Date.now(),
        currentFocus: null,
        history: [],
        isArchived: false,
      };
      ideas.value.push(newIdea);
    };

    // 4. Action: Set Focus before Work (Commit)
    const setPreWorkCommit = (ideaId: string, text: string) => {
      const idea = ideas.value.find((i) => i.id === ideaId);
      if (idea && text.trim()) {
        idea.currentFocus = text;
        idea.lastFedAt = Date.now(); // Füttert die Idee
      }
    };

    // 5. Action: Set Focus after Work
    const completeCurrentFocus = (ideaId: string) => {
      const idea = ideas.value.find((i) => i.id === ideaId);
      if (idea && idea.currentFocus) {
        idea.history.unshift({
          date: Date.now(),
          type: "commit",
          text: idea.currentFocus,
        });
        idea.currentFocus = null; // Focus reset
        idea.lastFedAt = Date.now();
      }
    };

    // 6. Action: Submit Success Log after Work (Success)
    const logPostWorkSuccess = (ideaId: string, text: string) => {
      const idea = ideas.value.find((i) => i.id === ideaId);
      if (idea && text.trim()) {
        idea.history.unshift({
          date: Date.now(),
          type: "success",
          text,
        });
        idea.lastFedAt = Date.now(); // Füttert die Idee
      }
    };

    return {
      ideas,
      getIdeaEnergy,
      addIdea,
      setPreWorkCommit,
      completeCurrentFocus,
      logPostWorkSuccess,
    };
  },
  {
    /**
     * this plugin automatically saves the store state to localStorage
     * and restores it on page reload.
     * the key in localStorage will be "ideaStore" (derived from the store name "ideas")
     */
    persist: true,
  },
);
