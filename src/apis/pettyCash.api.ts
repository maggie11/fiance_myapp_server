import { PettyCashService } from '../services/pettyCash.service'
import { ProjectService } from '../services/project.service'
import res from '../config/response'
import { InjectUserInfo } from '../decorators/InjectUserInfo'
import { Log } from '../decorators/Log'
import { find } from '../models/pettyCash.model'
import { ICheckPettyCashParams, ICreatePettyCashParams, IPettyCashListParams, ISubmitPettyCashLincenseParams, IUpdatePettyCashParams } from '../types/pettyCash.type'
import { CheckAuth } from '../decorators/CheckAuth'
// import { sum as pettyCashSum } from '../models/pettyCash.model'
// import { sum as costSum } from '../models/cost.model'
import { _ } from '../config/db'

const pettyCashService = new PettyCashService()
const projectService = new ProjectService()

export class PettyCashApi {
    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async createPettyCash (context: any, params: ICreatePettyCashParams) {
        const { projectId } = params
        const project = await projectService.projectDetail(context, { _id: projectId })
        if(project.status === 1) {
            return res.error({ code: 0, message: '项目已结束' })
        }
        if(project.userId !== context.user._id) {
            return res.error({ code: 0, message: '无法操作他人创建的信息' })
        }
        // const pettyCash = await pettyCashSum({ projectId, type: 1 })
        // const cost = await costSum({ projectId, type: _.neq(3) })
        // if(type === 1 && pettyCash + amount > cost) {
        //     return res.error({ code: 0, message: '备用金总额不能大于成本' })
        // } 
        const result = await pettyCashService.createPettyCash(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async updatePettyCash (context: any, params: IUpdatePettyCashParams) {
        const { _id } = params
        const pettyCash = await find({ _id })
        if(pettyCash.userId !== context.user._id) {
            return res.error({ code: 0, message: '无法操作他人创建的信息' })
        }
        const result = await pettyCashService.updatePettyCash(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async deletePettyCash (context: any, params: { _id: string }) {
        const { _id } = params
        const pettyCash = await find({ _id })
        if(pettyCash.userId !== context.user._id) {
            return res.error({ code: 0, message: '无法操作他人创建的信息' })
        }
        const result = await pettyCashService.deletePettyCash(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    async pettyCashList (context: any, params: IPettyCashListParams) {
        const result = await pettyCashService.pettyCashList(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async submitPettyCash (context: any, params: { _id: string }) {
        const { _id } = params
        const pettyCash = await find({ _id })
        if(pettyCash.userId !== context.user._id) {
            return res.error({ code: 0, message: '无法操作他人创建的信息' })
        }
        if(!pettyCash.attachment) {
            return res.error({ code: 0, message: '请补充附件（明细）' })
        }
        const result = await pettyCashService.submitPettyCash(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async checkPettyCash(context: any, params: ICheckPettyCashParams) {
        const result = await pettyCashService.checkPettyCash(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async submitPettyCashLincenseByGet(context: any, params: ISubmitPettyCashLincenseParams) {
        const result = await pettyCashService.submitPettyCashLincense(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async submitPettyCashLincenseByReturn(context: any, params: ISubmitPettyCashLincenseParams) {
        const result = await pettyCashService.submitPettyCashLincense(context, params)
        return res.success(result)
    }
}