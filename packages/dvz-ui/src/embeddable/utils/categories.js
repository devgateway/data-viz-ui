export const normalizeCategories = (categories) => {
    if (Array.isArray(categories)) {
        return categories.join(',');
    }
    if (typeof categories === 'string') {
        try {
            const parsed = JSON.parse(categories);
            if (Array.isArray(parsed)) {
                return parsed.join(',');
            }
        } catch (e) {
            return categories;
        }
    }
    return categories;
};
