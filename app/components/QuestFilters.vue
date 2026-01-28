<script setup lang="ts">
interface FilterProps {
  searchQuery: string
  activeOnly: boolean
}

const props = defineProps<FilterProps>()

const emit = defineEmits<{
  'update:searchQuery': [value: string]
  'update:activeOnly': [value: boolean]
}>()
</script>

<template>
  <div class="filters">
    <div class="search-field">
      <label for="search" class="label">Rechercher par code ou titre</label>
      <input
        id="search"
        type="text"
        :value="props.searchQuery"
        @input="emit('update:searchQuery', ($event.target as HTMLInputElement).value)"
        placeholder="Rechercher..."
        class="input"
      />
    </div>

    <label class="checkbox-field">
      <input
        type="checkbox"
        :checked="props.activeOnly"
        @change="emit('update:activeOnly', ($event.target as HTMLInputElement).checked)"
        class="checkbox"
      />
      <span>Actives seulement</span>
    </label>
  </div>
</template>

<style scoped>
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 24px;
  align-items: flex-end;

  .search-field {
    flex: 1;
    min-width: 250px;

    .label {
      display: block;
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--color-text);
      margin-bottom: 6px;
    }

    .input {
      width: 100%;
      padding: 10px 14px;
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      font-size: 0.875rem;
      transition: border-color 0.2s, box-shadow 0.2s;

      &:focus {
        outline: none;
        border-color: var(--color-primary);
        box-shadow: 0 0 0 3px rgba(0, 220, 130, 0.15);
      }
    }
  }

  .checkbox-field {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    font-size: 0.875rem;
    font-weight: 500;
    padding: 10px 0;

    .checkbox {
      width: 18px;
      height: 18px;
      accent-color: var(--color-primary);
    }
  }
}
</style>

