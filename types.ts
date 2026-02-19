export type ExecutionState = 'IDLE' | 'RUNNING' | 'ANALYZING' | 'SUCCESS' | 'ERROR';

export interface CodeTemplate {
  [key: string]: string;
}

export interface GeminiConfig {
  apiKey: string;
}