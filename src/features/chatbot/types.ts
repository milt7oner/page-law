/**
 * Contrato del asistente. Cualquier proveedor (flujo guiado local, IA, WhatsApp Business API)
 * debe implementar `ChatProvider`, de modo que la interfaz no dependa del proveedor.
 */
export interface ChatOption {
  id: string;
  label: string;
}

export interface ChatAction {
  type: "link" | "whatsapp";
  label: string;
  href: string;
}

export interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  content: string;
  options?: ChatOption[];
  actions?: ChatAction[];
}

export interface ChatReply {
  messages: Omit<ChatMessage, "id" | "role">[];
  /** Si es true, la interfaz habilita el campo de texto libre. */
  expectsText?: boolean;
  textPlaceholder?: string;
}

export type ChatInput = { kind: "option"; id: string; label: string } | { kind: "text"; value: string };

export interface ChatProvider {
  /** Nombre visible del modo de atención. */
  label: string;
  start(): ChatReply;
  respond(input: ChatInput): Promise<ChatReply>;
}
