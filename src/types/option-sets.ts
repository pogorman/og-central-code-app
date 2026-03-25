export const TASK_TYPE = {
  Personal: 468510000,
  Work: 468510001,
  Learning: 468510002,
} as const;

export type TaskTypeValue = (typeof TASK_TYPE)[keyof typeof TASK_TYPE];

export const TASK_TYPE_LABELS: Record<TaskTypeValue, string> = {
  [TASK_TYPE.Personal]: "Personal",
  [TASK_TYPE.Work]: "Work",
  [TASK_TYPE.Learning]: "Learning",
};

export const TASK_STATUS = {
  RecognizedPondering: 468510000,
  InProgress: 468510001,
  PendingCommunication: 468510002,
  OnHold: 468510003,
  WrappingUp: 468510004,
  Complete: 468510005,
} as const;

export type TaskStatusValue = (typeof TASK_STATUS)[keyof typeof TASK_STATUS];

export const TASK_STATUS_LABELS: Record<TaskStatusValue, string> = {
  [TASK_STATUS.RecognizedPondering]: "Recognized/Pondering",
  [TASK_STATUS.InProgress]: "In Progress",
  [TASK_STATUS.PendingCommunication]: "Pending Communication",
  [TASK_STATUS.OnHold]: "On Hold",
  [TASK_STATUS.WrappingUp]: "Wrapping Up",
  [TASK_STATUS.Complete]: "Complete",
};

export const TASK_PRIORITY = {
  Eh: 468510001,
  Low: 468510000,
  High: 468510003,
  TopPriority: 468510002,
} as const;

export type TaskPriorityValue =
  (typeof TASK_PRIORITY)[keyof typeof TASK_PRIORITY];

export const TASK_PRIORITY_LABELS: Record<TaskPriorityValue, string> = {
  [TASK_PRIORITY.TopPriority]: "Top priority... no kidding!",
  [TASK_PRIORITY.High]: "High... next in line after top priority...",
  [TASK_PRIORITY.Low]: "Low... but on deck for sure",
  [TASK_PRIORITY.Eh]: "Eh... Get to it when you can",
};

export const IDEA_CATEGORY = {
  CopilotStudio: 468510000,
  CanvasApps: 468510001,
  ModelDrivenApps: 468510002,
  PowerAutomate: 468510003,
  PowerPages: 468510004,
  Azure: 468510005,
  AIGeneral: 468510006,
  AppGeneral: 468510007,
  Other: 468510008,
} as const;

export type IdeaCategoryValue =
  (typeof IDEA_CATEGORY)[keyof typeof IDEA_CATEGORY];

export const IDEA_CATEGORY_LABELS: Record<IdeaCategoryValue, string> = {
  [IDEA_CATEGORY.CopilotStudio]: "Copilot Studio",
  [IDEA_CATEGORY.CanvasApps]: "Canvas Apps",
  [IDEA_CATEGORY.ModelDrivenApps]: "Model-Driven Apps",
  [IDEA_CATEGORY.PowerAutomate]: "Power Automate",
  [IDEA_CATEGORY.PowerPages]: "Power Pages",
  [IDEA_CATEGORY.Azure]: "Azure",
  [IDEA_CATEGORY.AIGeneral]: "AI General",
  [IDEA_CATEGORY.AppGeneral]: "App General",
  [IDEA_CATEGORY.Other]: "Other",
};
