export interface Duration {
  pre_assessment: string;
  assessment_tool_demonstration: string;
  report_consultancy: string;
}

export interface Tool {
  name: string;
  age_range: string;
  package_price: number;
  description?: string;
  duration: Duration;
}

export interface Assessment {
  sl: number;
  title: string;
  bgColor: string;
  tools: Tool[];
}
