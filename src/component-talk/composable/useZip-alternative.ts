import { watch, type WatchSource, type Ref } from 'vue';

type MaybeRef<T> = T | Ref<T>;

export function useZip<P,T extends MaybeRef<P>[]>(
  sources: [...T],
  callback: (values: T) => void
) {
  const numSources = sources.length;
  const newValues: any[] = new Array(numSources).fill(undefined);
  const hasChanged: boolean[] = new Array(numSources).fill(false);

  sources.forEach((source, index) => {
    watch(source as WatchSource, (newValue) => {
      newValues[index] = newValue;
      hasChanged[index] = true;

      // Check if all sources have changed
      if (hasChanged.every(Boolean)) {
        // All sources have emitted, so we can "zip"
        callback([...newValues] as T);

        // Reset the tracking for the next zip
        hasChanged.fill(false);
      }
    });
  });
}