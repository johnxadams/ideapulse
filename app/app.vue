<template>
  <div
    style="
      padding: 20px;
      font-family: sans-serif;
      max-width: 600px;
      margin: 0 auto;
    "
  >
    <h1>IdeaPulse Prototyp</h1>

    <form @submit.prevent="handleAddIdea" style="margin-bottom: 30px">
      <input
        v-model="newIdeaTitle"
        placeholder="Schneller Brain-Dump: Was schwirrt im Kopf?"
        style="
          width: 70%;
          padding: 8px;
          border: 1px solid #ccc;
          border-radius: 4px;
        "
      />
      <button
        type="submit"
        style="
          padding: 8px 15px;
          margin-left: 10px;
          cursor: pointer;
          border: 1px solid olive;
          padding: 15px;
        "
      >
        Hinzufügen
      </button>
    </form>

    <hr />

    <h2>aktuelle Ideen:</h2>
    <div v-if="ideaStore.ideas.length === 0" style="color: gray">
      Noch keine Ideen eingetragen.
    </div>

    <ul style="list-style: none; padding: 0">
      <li
        v-for="idea in ideaStore.ideas"
        :key="idea.id"
        style="
          border: 1px solid #ccc;
          padding: 15px;
          margin-bottom: 15px;
          border-radius: 5px;
        "
      >
        <h3>{{ idea.title }}</h3>
        <p>
          ⚡ Energie:
          <strong
            >{{
              idea.getIdeaEnergy ? ideaStore.getIdeaEnergy(idea) : "100"
            }}%</strong
          >
        </p>

        <div style="margin-top: 10px">
          <!-- logPostWorkSuccess zweite paramater dynamisch machen -->
          <button
            @click="
              ideaStore.logPostWorkSuccess(idea.id, 'Etwas daran gearbeitet!')
            "
            style="font-size: 0.8rem; cursor: pointer; border: 1px olive solid"
          >
            🌱 +10% Energie (Success log)
          </button>
        </div>

        <div
          v-if="idea.history.length > 0"
          style="
            margin-top: 10px;
            font-size: 0.9rem;
            background: #000044;
            padding: 5px;
          "
        >
          <strong>Letzte Aktivitäten:</strong>
          <ul>
            <li v-for="entry in idea.history" :key="entry.date">
              ✅ {{ entry.text }}
            </li>
          </ul>
        </div>
      </li>
    </ul>
  </div>
</template>
<script setup lang="ts">
const ideaStore = useIdeaStore();

// state for brain-dump input
const newIdeaTitle = ref("");

const handleAddIdea = () => {
  if (newIdeaTitle.value.trim()) {
    ideaStore.addIdea(newIdeaTitle.value);
    newIdeaTitle.value = ""; // Eingabefeld leeren
  }
};
</script>
