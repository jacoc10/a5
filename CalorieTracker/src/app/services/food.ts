import { Injectable } from '@angular/core';
import { CalorieLog } from '../data/calorie-log';
import { DailyLog } from '../data/daily-log';
import { StorageService } from './storage';

@Injectable({providedIn: 'root'})

export class Food {
    public static calorieslogged: DailyLog[] = [];
    public static goal = 2000;
    public ready: Promise<void>;

    constructor(private storageservice: StorageService) {this.ready = this.loadsave();}


    getToday(): DailyLog {
        const today = new Date().toLocaleDateString('en-US');
        if (Food.calorieslogged.length == 0 || Food.calorieslogged[0].date != today) {
            Food.calorieslogged.unshift(new DailyLog());
        }
        return Food.calorieslogged[0];
    }

    async recordcalories(log: CalorieLog) {
        this.getToday().logs.push(log);
        await this.save()
    }

    get getRecords() {
        return Food.calorieslogged;
    }

    get getGoal() {return Food.goal;}

    async setGoal(newGoal: number) {
        Food.goal = newGoal;
        await this.save();
    }

    private async save() {
        await this.storageservice.set('data', Food.calorieslogged);
        await this.storageservice.set('goal', Food.goal);
    }

    private async loadsave() {
        const savedgoal = await this.storageservice.get('goal');
        const saveddata = await this.storageservice.get('data');
        if (savedgoal != null) {Food.goal = savedgoal;}
        if (saveddata == null) {return;}
        for (const entry of saveddata) {
            const record = new DailyLog()
            record.date = entry.date;
            
            for (const log of entry.logs) {
                const calorieLog = new CalorieLog(log.calories, log.name);
                record.logs.push(calorieLog);
            }
            Food.calorieslogged.push(record);
        }
    }

}
