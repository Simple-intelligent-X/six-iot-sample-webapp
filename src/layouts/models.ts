export interface PageTab {
  name: string;
  label: string;
  to: string;
  replace: boolean;
  icon?: string;
  disable?: boolean;
}

export interface PagePanel {
  header: PanelHeaderType;
  headerIcon?: string;
  headerTitle?: string;
  headerOpen?: boolean;
  panelContentClass?: string;
}

export interface StepPagePanel {
  header: PanelHeaderType;
  step: number;
  stepNextStepLabel: string;
  stepLastStepLabel: string;
  stepCommitLabel: string;

  stepSaveLabel?: string;
  stepCreateLabel?: string;
  stepUpdateLabel?: string;
  stepDeleteLabel?: string;
  stepSkipLabel?: string;

  steps: {
    stepNum: number;
    stepTitle: string;
    stepIcon?: string;
    stepDone?: boolean;
    stepCaption?: string;
  }[];
}

export enum PanelHeaderType {
  EXPANSION,
  STEPS,
  NONE,
}

//This is the common generic EntityAddParams which need to including the org information
export interface EntityAddParamsInOrg<T> {
  instance?: T;
  orgId: string;
  orgName: string;
}

export interface EntityAddParamsInOrgLabel<T> {
  instance?: T;
  orgId: string;
  orgName: string;
}
