import {test, expect} from '@playwright/test'
import { CreateMobilePlan } from '../page-objects/createMobilePlan'

test("Customer Selects A Sim Plan", async({ page })=>{
    const instance_CreateMobilePlan= new CreateMobilePlan (page);

    await instance_CreateMobilePlan.visit()

})