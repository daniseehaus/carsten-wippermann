const basis = import.meta.env.BASE_URL.replace(/\/$/, '');

// Interner Link, der auch unter einem Unterpfad (GitHub-Pages-Testadresse) funktioniert.
// Seiten enden auf /, sonst leitet GitHub Pages jeden Klick erst weiter.
export const url = (pfad: string) => basis + (/\/$|\.\w+$/.test(pfad) ? pfad : pfad + '/');
