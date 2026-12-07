import { CalorieLog } from "./calorie-log";

export class DailyLog {
    constructor(
        public date: string = new Date().toLocaleDateString('en-US'),
        public logs: CalorieLog[] = [],
    ) {}


get CalorieCount(): number {
    return this.logs.reduce((total, log) => total + log.calories, 0);
}

}