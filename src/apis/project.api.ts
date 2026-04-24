import { InjectUserInfo } from "../decorators/InjectUserInfo";
import { Log } from "../decorators/Log";
import { ICreateProjectParams, IProjectListParams, ISubmitContractDocParams, ISubmitSettlementDocParams, IUpdateProjectParams } from "../types/project.type";
import { ProjectService } from '../services/project.service'
import res from '../config/response'
import { CheckAuth } from "../decorators/CheckAuth";
import { count as costCount, sum as costSum } from '../models/cost.model';
import { count as incomeCount, sum as incomeSum } from "../models/income.model";
import { count as pettyCashCount } from "../models/pettyCash.model";
import { update } from '../models/project.model'
import { round } from "../config/utils";

const projectService = new ProjectService()

export class ProjectApi {
    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async createProject(context: any, params: ICreateProjectParams) {
        const result = await projectService.createProject(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async updateProject(context: any, params: IUpdateProjectParams) {
        const result = await projectService.updateProject(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth('allProjectList')
    async projectList(context: any, params: IProjectListParams) {
        const result = await projectService.projectList(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async deleteProject(context: any, params: { _id: string }) {
        const { _id } = params
        const search = {
            projectId: _id,
            deleteStatus: 0
        }
        const cost = await costCount(search)
        const income = await incomeCount(search)
        const pettyCash = await pettyCashCount(search)
        if(cost > 0 || income > 0 || pettyCash > 0) {
            return res.error({ code: 0, message: '该项目还存在绑定的流程' })
        }
        const result = await projectService.deleteProject(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async finishProject(context: any, params: { _id: string }) {
        const { _id } = params
        const project = await projectService.projectDetail(context, params)
        if(!project) {
            return res.error({ code: 0, message: '记录不存在' })
        }
        const search = {
            status: { $in: [0, 1, 3] }, 
            projectId: _id,
            deleteStatus: 0
        }
        const cost = await costCount(search)
        const income = await incomeCount(search)
        const pettyCash = await pettyCashCount(search)
        if(cost > 0 || income > 0 || pettyCash > 0) {
            return res.error({ code: 0, message: '该项目还存在未完成的流程' })
        }
        const costAmount = await costSum({ 
            projectId: _id,
            type: { $in: [1, 2, 4] },
            status: 2 
        })
        const incomeAmount = await incomeSum({
            projectId: _id,
            status: 2
        })
        const profit = round(incomeAmount - costAmount)
        const bonus = Math.floor(profit * project.percent) / 100
        const result = await projectService.finishProject(context, {
            _id,
            status: 1,
            costAmount, 
            incomeAmount, 
            profit,
            netProfit: round(profit - bonus),
            bonus
        })
        return res.success(result)
    }

    @InjectUserInfo()
    async projectDetail(context: any, params: { _id: string }) {
        const result = await projectService.projectDetail(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async submitContractDoc(context: any, params: ISubmitContractDocParams) {
        const result = await projectService.submitContractDoc(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async submitSettlementDoc(context: any, params: ISubmitSettlementDocParams) {
        const result = await projectService.submitSettlementDoc(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    async myProjectList(context: any, params: IProjectListParams) {
        const result = await projectService.myProjectList(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    async projectStatistics(context: any, params: { _id: string}) {
        const result = await projectService.projectStatistics(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    async totalStatistics(context: any) {
        const result = await projectService.totalStatistics(context)
        return res.success(result)
    }
}