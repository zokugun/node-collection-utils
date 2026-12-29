export function asLookup<K extends string = string>(...keys: K[]): Readonly<Record<K, true>> {
	const result = Object.create(null);

	for (const key of keys) {
		result[key] = true;
	}

	return Object.freeze(result);
}
