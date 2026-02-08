import { CronJob } from 'cron';

export type CronTime = string | Date;
export type OnTick = () => void;

export class CronService {
  static createCronJob( cronTime: CronTime, onTick: OnTick ): CronJob {
    const job = new CronJob(cronTime, onTick);
    job.start();
    return job;
  }
}