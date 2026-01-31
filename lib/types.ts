// LLM response schema for explainer
export interface TechnicalBasics {
  what_it_is: string;
  what_you_need_to_know: string[];
  analogy: string;
  common_misconceptions: string[];
}

export interface Applications {
  use_cases: string[];
  how_to_use: string[];
  example_prompts: string[];
  limitations: string[];
}

export interface ExplainResponse {
  technical_basics: TechnicalBasics;
  applications: Applications;
}
