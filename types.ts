
export interface CropDiagnosis {
  cropName: string;
  diseaseName: string;
  confidence: number;
  description: string;
  symptoms: string[];
  causes: string[];
  solutions: {
    organic: string[];
    chemical: string[];
  };
  prevention: string[];
}

export interface Language {
  code: string;
  name: string;
  nativeName: string;
}

export enum AppStatus {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  ANALYZING = 'ANALYZING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
