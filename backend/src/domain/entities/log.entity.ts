
export type LogSeverityLevel = 'low' | 'medium' | 'high';

export class LogEntity {
  constructor(
    public readonly severityLevel: LogSeverityLevel,
    public readonly message: string,
    public readonly origin: string,
    public readonly createdAt: Date = new Date(),
    public readonly type: string,
    public readonly hostname: string,
    public readonly metadata?: Record<string, unknown>,
  ){}
}