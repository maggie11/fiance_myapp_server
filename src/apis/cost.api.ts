import { CostService } from '../services/cost.service'
import { ProjectService } from '../services/project.service'
import res from '../config/response'
import { InjectUserInfo } from '../decorators/InjectUserInfo'
import { Log } from '../decorators/Log'
import { find } from '../models/cost.model'
import { ICheckCostParams, ICostListParams, ICreateCostParams, ISubmitCostLincenseParams, IUpdateCostParams } from '../types/cost.type'
import { CheckAuth } from '../decorators/CheckAuth'

const costService = new CostService()
const projectService = new ProjectService()

export class CostApi {
    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async createCost (context: any, params: ICreateCostParams) {
        const { projectId } = params
        const project = await projectService.projectDetail(context, { _id: projectId })
        if(project.status === 1) {
            return res.error({ code: 0, message: '项目已结束' })
        }
        if(project.userId !== context.user._id) {
            return res.error({ code: 0, message: '无法操作他人创建的信息' })
        }
        const result = await costService.createCost(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async updateCost (context: any, params: IUpdateCostParams) {
        const { _id } = params
        const cost = await find({ _id })
        if(cost.userId !== context.user._id) {
            return res.error({ code: 0, message: '无法操作他人创建的信息' })
        }
        const result = await costService.updateCost(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    async costList (context: any, params: ICostListParams) {
        const result = await costService.costList(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async deleteCost (context: any, params: { _id: string }) {
        const { _id } = params
        const cost = await find({ _id })
        if(cost.userId !== context.user._id) {
            return res.error({ code: 0, message: '无法操作他人创建的信息' })
        }
        const result = await costService.deleteCost(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async submitCost(context: any, params: { _id: string }) {
        const { _id } = params
        const cost = await find({ _id })
        if(cost.userId !== context.user._id) {
            return res.error({ code: 0, message: '无法操作他人创建的信息' })
        }
        if(cost.type === 1 && !(cost?.attachment?.length > 0) && cost.sendCompany !== '其他单位') {
            return res.error({ code: 0, message: '未上传附件' })
        }
        const result = await costService.submitCost(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async checkCost(context: any, params: ICheckCostParams) {
        const result = await costService.checkCost(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async withdrawCost(context: any, params: { _id: string }) {
        const { _id } = params
        const cost = await find({ _id })
        const project = await projectService.projectDetail(context, { _id: cost.projectId })
        if(project.status === 1) {
            return res.error({ code: 0, message: '项目已结束' })
        }
        const result = await costService.withdrawCost(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async submitCostLincense(context: any, params: ISubmitCostLincenseParams) {
        const result = await costService.submitCostLincense(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    async costCompanyList(context: any) {
        const result = await costService.costCompanyList(context)
        return res.success(result)
    }
}