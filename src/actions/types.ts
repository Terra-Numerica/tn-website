/** État renvoyé par les Server Actions aux formulaires : uniquement des messages destinés à l'interface. */
export type FormState = { error?: string; message?: string } | undefined;
