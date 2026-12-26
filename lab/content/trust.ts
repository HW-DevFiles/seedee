export type PermissionItem = {
  id: string;
  name: string;
  state: "Planned";
  purpose: string;
  permissions: string;
  processing: string;
  storage: string;
  controls: string;
  training: string;
  providers: string;
};

export const trustIntro = {
  heading: "Your world stays yours.",
  lead: "This is the intended approach for Seedee products, written in plain language. It is not a published privacy policy, and it is not a security guarantee.",
};

export const trustTopics = [
  {
    title: "What a product may access",
    body: "MiniMii is being designed so you choose which tools to connect. The exact data each connection would read has not been published.",
  },
  {
    title: "Why that access would be needed",
    body: "A connection would exist to help with the task you asked for, such as reading a calendar event you chose to share. The final purpose for each tool still needs review.",
  },
  {
    title: "Where processing takes place",
    body: "Processing location has not been published. This site does not claim that work stays on your device.",
  },
  {
    title: "What is stored",
    body: "Storage details have not been published. Early access emails are not collected, because there is no signup backend.",
  },
  {
    title: "How you manage permissions",
    body: "The plan is to let you choose plugins and connections. The actual permission screens are not available yet.",
  },
  {
    title: "How you delete information",
    body: "A deletion process has not been published.",
  },
  {
    title: "AI training",
    body: "Whether any product data would be used for training has not been published. This site does not claim that data is excluded from training.",
  },
  {
    title: "Third-party AI providers",
    body: "No AI providers have been named for MiniMii or the Seedee app.",
  },
] as const;

export const minimiiPermissions: PermissionItem[] = [
  {
    id: "calendar",
    name: "Calendar",
    state: "Planned",
    purpose:
      "A planned connection so MiniMii could help with the shape of a day. This is not implemented.",
    permissions: "The calendar permissions MiniMii would request are unknown.",
    processing: "Where calendar data would be processed is unknown.",
    storage: "Whether calendar data would be stored is unknown.",
    controls:
      "The plan is to let you choose this connection. The controls are not built yet.",
    training: "Training use is unknown.",
    providers: "No calendar or AI provider has been named.",
  },
  {
    id: "mail",
    name: "Mail",
    state: "Planned",
    purpose:
      "A planned connection for mail you choose to share. This is not implemented.",
    permissions: "The mail permissions MiniMii would request are unknown.",
    processing: "Where mail would be processed is unknown.",
    storage: "Whether mail would be stored is unknown.",
    controls:
      "The plan is to let you choose this connection. The controls are not built yet.",
    training: "Training use is unknown.",
    providers: "No mail or AI provider has been named.",
  },
  {
    id: "documents",
    name: "Documents",
    state: "Planned",
    purpose:
      "A planned connection for documents you choose to share. This is not implemented.",
    permissions: "The document permissions MiniMii would request are unknown.",
    processing: "Where documents would be processed is unknown.",
    storage: "Whether documents would be stored is unknown.",
    controls:
      "The plan is to let you choose this connection. The controls are not built yet.",
    training: "Training use is unknown.",
    providers: "No document or AI provider has been named.",
  },
  {
    id: "chat",
    name: "Chat",
    state: "Planned",
    purpose:
      "A planned connection for conversations you choose to share. This is not implemented.",
    permissions: "The chat permissions MiniMii would request are unknown.",
    processing: "Where chat data would be processed is unknown.",
    storage: "Whether chat data would be stored is unknown.",
    controls:
      "The plan is to let you choose this connection. The controls are not built yet.",
    training: "Training use is unknown.",
    providers: "No chat or AI provider has been named.",
  },
];
