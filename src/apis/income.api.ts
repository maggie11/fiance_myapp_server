import { IncomeService } from '../services/income.service'
import { ProjectService } from '../services/project.service'
import res from '../config/response'
import { ICheckIncomeParams, ICreateIncomeParams, IIncomeListParams, ISubmitIncomeTicketParams, IUpdateIncomeParams } from '../types/income.type'
import { InjectUserInfo } from '../decorators/InjectUserInfo'
import { Log } from '../decorators/Log'
import { find } from '../models/income.model'
import { update as updateProject } from '../models/project.model'
import { CheckAuth } from '../decorators/CheckAuth'
import { _ } from '../config/db'

const incomeService = new IncomeService()
const projectService = new ProjectService()

export class IncomeApi {
    
    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async createIncome (context: any, params: ICreateIncomeParams) {
        const { projectId } = params
        const project = await projectService.projectDetail(context, { _id: projectId })
        if(project.status === 1) {
            return res.error({ code: 0, message: '项目已结束' })
        }
        if(project.userId !== context.user._id) {
            return res.error({ code: 0, message: '无法操作他人创建的信息' })
        }
        const result = await incomeService.createIncome(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async updateIncome (context: any, params: IUpdateIncomeParams) {
        const { _id } = params
        const income = await find({ _id })
        if(income.userId !== context.user._id) {
            return res.error({ code: 0, message: '无法操作他人创建的信息' })
        }
        const result = await incomeService.updateIncome(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async deleteIncome (context: any, params: { _id: string }) {
        const { _id } = params
        const income = await find({ _id })
        if(income.userId !== context.user._id) {
            return res.error({ code: 0, message: '无法操作他人创建的信息' })
        }
        const result = await incomeService.deleteIncome(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    async incomeList (context: any, params: IIncomeListParams) {
        const result = await incomeService.incomeList(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async submitIncome(context: any, params: { _id: string }) {
        const { _id } = params
        const income = await find({ _id })
        if(income.userId !== context.user._id) {
            return res.error({ code: 0, message: '无法操作他人创建的信息' })
        }
        const result = await incomeService.submitIncome(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async checkIncome(context: any, params: ICheckIncomeParams) {
        const result = await incomeService.checkIncome(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async confirmReturnIncome(context: any, params: { _id: string }) {
        const { _id } = params
        const income = await find({ _id })
        if(!income) {
            return res.error({ code: 0, message: '记录不存在' })
        }
        const result = await incomeService.confirmReturnIncome(context, params)
        await updateProject(income.projectId, { 
            returnTime: new Date().getTime(),
            returnAmount: _.inc(income.ticketAmount),
        })
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async submitIncomeTicket(context: any, params: ISubmitIncomeTicketParams) {
        const result = await incomeService.submitIncomeTicket(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    async incomeTitleList(context: any) {
        const result = await incomeService.incomeTitleList(context)
        return res.success(result)
    }
}