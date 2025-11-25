export interface LispTool {
  id: string;
  commandName: string;
  description: string;
  code: string;
  status: 'draft' | 'generating' | 'ready' | 'error';
}

export interface SetupConfig {
  packageName: string;
  includeMenu: boolean;
}

export interface GenerationResponse {
  code: string;
  explanation?: string;
}
